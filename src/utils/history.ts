import type { LitElement } from 'lit';
import type { HomeAssistant } from '../types';
import { isEntityUnavailable, isNumericState } from './entities';

export interface HistoryPoint {
  s?: string;
  state?: string;
  lu?: number;
  lc?: number;
  last_updated?: string;
  last_changed?: string;
}

export type HistoryResponse = Record<string, HistoryPoint[]>;

export function fetchEntityHistory(
  hass: HomeAssistant,
  entityIds: string[],
  start: Date,
  end: Date,
): Promise<HistoryResponse> {
  return hass.callWS<HistoryResponse>({
    type: 'history/history_during_period',
    start_time: start.toISOString(),
    end_time: end.toISOString(),
    entity_ids: entityIds,
    minimal_response: true,
    no_attributes: true,
    significant_changes_only: false,
  });
}

export function downsamplePoints(nums: number[], maxPoints = 24): number[] {
  if (nums.length <= maxPoints) return nums;
  if (maxPoints <= 1) return [nums[nums.length - 1]];
  return Array.from(
    { length: maxPoints },
    (_, i) => nums[Math.round((i / (maxPoints - 1)) * (nums.length - 1))],
  );
}

export interface SparklineFetchOptions {
  requireNumeric?: boolean;
  minHours?: number;
  maxHours?: number;
  ttlMs?: number;
  maxPoints?: number;
}

/**
 * Shared sparkline history fetcher & cache controller for cards that render
 * mini background/inline history curves.
 */
export class SparklineController {
  points: number[] = [];
  loading = false;
  private _lastFetch = 0;
  private _lastEntityId?: string;
  private _fetchSeq = 0;

  constructor(private _host: LitElement) {}

  reset(): void {
    this._lastFetch = 0;
    this._lastEntityId = undefined;
    this._fetchSeq += 1;
    this.points = [];
    this.loading = false;
  }

  async maybeFetch(
    hass: HomeAssistant,
    entityId: string | undefined,
    hours: number,
    options?: SparklineFetchOptions,
  ): Promise<void> {
    if (!entityId) return;

    if (this._lastEntityId !== entityId) {
      this._lastEntityId = entityId;
      this._lastFetch = 0;
      this.points = [];
    }

    const entity = hass.states[entityId];
    if (isEntityUnavailable(entity)) return;
    if (options?.requireNumeric && !isNumericState(entity)) return;

    const ttlMs = options?.ttlMs ?? 300_000;
    if (Date.now() - this._lastFetch <= ttlMs) return;

    const seq = ++this._fetchSeq;
    this._lastFetch = Date.now();
    const shouldShowLoading = this.points.length === 0;
    if (shouldShowLoading && !this.loading) {
      this.loading = true;
      queueMicrotask(() => {
        if (seq === this._fetchSeq && this.loading) {
          this._host.requestUpdate();
        }
      });
    }

    const minHours = options?.minHours ?? 1;
    const maxHours = options?.maxHours ?? 72;
    const clampedHours = Math.min(maxHours, Math.max(minHours, Number(hours) || 12));
    const end = new Date();
    const start = new Date(end.getTime() - clampedHours * 3600 * 1000);
    const maxPoints = options?.maxPoints ?? 24;

    try {
      const res = await fetchEntityHistory(hass, [entityId], start, end);
      if (seq !== this._fetchSeq || this._lastEntityId !== entityId) return;
      const raw = res?.[entityId];
      if (!raw) {
        this.points = [];
        return;
      }
      const nums = raw
        .map((p) => Number(p.s ?? p.state))
        .filter((n) => !Number.isNaN(n));
      this.points = downsamplePoints(nums, maxPoints);
    } catch {
      // Keep previous points if WS call fails transiently
    } finally {
      if (seq === this._fetchSeq) {
        this.loading = false;
        this._host.requestUpdate();
      }
    }
  }
}
