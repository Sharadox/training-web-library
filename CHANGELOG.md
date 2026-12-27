# Changelog

What changed in each version of `@sharadox/training-web-library`, newest first.

## 0.1.0

The first version: the types of exercises, movement figures, programs and training records; `MovementFigure`, an SVG
figure drawn from joint angles by forward kinematics, animated with SMIL and drawn as still poses side by side for
reduced motion, with its pure helpers (`posePoint`, `poseInterpolate`, `figureFrame`, `figurePath`, `SEGMENT_LENGTH`,
`STANDING_HIP_HEIGHT`); the program calendar (`programWeek`, `programPhase`, `sessionsOn`, `doseFor`, `sessionSets`,
`sessionSetCount`, `dayPlan`); checklist progress (`sessionProgress`, `isSessionDone`); the running ramp (`runningRamp`,
`rampCheck`); training statistics (`streak`, `sessionsPerWeek`, `completionRate`, `runTotals`, `bestAmount`, `painFlags`,
`weeklyLoad`); and time-zone-free calendar arithmetic (`dayNumber`, `dayDate`, `dayWeekday`, `isoWeek`).
