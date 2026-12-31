import { arc } from 'd3-shape';

const OUTER_RADIUS = 12;
const INNER_RADIUS = 8;
const CORNER_RADIUS = 1;
const ANIMATION_FRAMES = 60;
const MIN_ANGLE = 0.25; // rad ~14deg

export class ScoreDonutUtils {
  private readonly isSemiDonut: boolean;
  private readonly value: number;
  private readonly isGauge: boolean;

  constructor(value: number, isSemiDonut: boolean, gauge?: boolean) {
    this.isGauge = Boolean(gauge);
    this.isSemiDonut = isSemiDonut;
    this.value = Math.max(Math.min(value, 100), 0);
  }

  public get viewBox() {
    return this.isSemiDonut ? '0 0 24 12' : '0 0 24 24';
  }

  private get totalAngle() {
    return this.isSemiDonut ? Math.PI : 2 * Math.PI;
  }

  private get valueAngle() {
    if (this.value <= 0) return 0;
    if (this.value >= 100) return this.totalAngle;

    const angle = this.totalAngle * (this.value / 100);

    return Math.min(
      Math.max(angle, MIN_ANGLE),
      this.totalAngle - MIN_ANGLE,
    );
  }

  public get hasValue() {
    return this.value > 0;
  }

  public get hasBase() {
    return this.value < 100;
  }

  public get valuePath() {
    return arc<void>()
      .innerRadius(this.isGauge ? INNER_RADIUS + 1 : INNER_RADIUS)
      .outerRadius(OUTER_RADIUS)
      .startAngle(0)
      .endAngle(this.valueAngle)
      .cornerRadius(CORNER_RADIUS)() ?? '';
  }

  public get gaugePath() {
    return arc<void>()
      .innerRadius(0)
      .outerRadius(INNER_RADIUS)
      .startAngle(0)
      .endAngle(this.valueAngle)() ?? '';
  }

  public get basePath() {
    return arc<void>()
      .innerRadius(this.isGauge ? INNER_RADIUS + 1 : INNER_RADIUS)
      .outerRadius(OUTER_RADIUS)
      .startAngle(0)
      .endAngle(this.totalAngle)
      .cornerRadius(CORNER_RADIUS)() ?? '';
  }

  private pathByAngle(angle: number) {
    return arc<void>()
      .innerRadius(this.isGauge ? INNER_RADIUS + 1 : INNER_RADIUS)
      .outerRadius(OUTER_RADIUS)
      .startAngle(0)
      .endAngle(angle)
      .cornerRadius(CORNER_RADIUS)();
  }

  private gaugePathByAngle(angle: number) {
    return arc<void>()
      .innerRadius(0)
      .outerRadius(INNER_RADIUS)
      .startAngle(0)
      .endAngle(angle)();
  }

  private get animationAngles() {
    const from = 0;
    const to = this.valueAngle;

    return Array.from(
      { length: ANIMATION_FRAMES },
      (_, i) => from + (to - from) * (i / ANIMATION_FRAMES),
    );
  }

  public get valueAnimationFrames() {
    return this.animationAngles.map((angle) => this.pathByAngle(angle)).join(';');
  }

  public get gaugeAnimationFrames() {
    return this.animationAngles.map((angle) => this.gaugePathByAngle(angle)).join(';');
  }
}
