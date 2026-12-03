export type HeadingLevel = 1 | 2 | 3 | 4 | 5;
export type NextHeadingLevel = 2 | 3 | 4 | 5 | 6;

export class LimitsUtils {
  private static readonly nextLevelMap: Record<HeadingLevel, NextHeadingLevel> = {
    1: 2,
    2: 3,
    3: 4,
    4: 5,
    5: 6,
  };

  public static getNextLevel(level: HeadingLevel): NextHeadingLevel {
    return this.nextLevelMap[level];
  }
}
