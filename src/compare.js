/**
 * Compares two analyzed resume records (base -> target) to determine whether
 * the updated resume improved across overall score, ATS score, dimensions,
 * skills, company fit, and resolved recommendations.
 *
 * @param {object} baseRecord  Stored resume record (older / baseline)
 * @param {object} targetRecord Stored resume record (newer / updated)
 */
export function compareResumes(baseRecord, targetRecord) {
  const baseA = baseRecord.analysis;
  const targetA = targetRecord.analysis;

  const baseAts = baseA.atsScore ?? baseA.dimensions.atsCompatibility;
  const targetAts = targetA.atsScore ?? targetA.dimensions.atsCompatibility;

  const overallDelta = targetA.overallScore - baseA.overallScore;
  const atsDelta = targetAts - baseAts;

  const dimensionDeltas = [
    {
      key: 'atsCompatibility',
      label: 'ATS & Formatting Compatibility',
      base: baseA.dimensions.atsCompatibility,
      target: targetA.dimensions.atsCompatibility,
      delta: targetA.dimensions.atsCompatibility - baseA.dimensions.atsCompatibility,
    },
    {
      key: 'impactAndMetrics',
      label: 'Impact & Quantification',
      base: baseA.dimensions.impactAndMetrics,
      target: targetA.dimensions.impactAndMetrics,
      delta: targetA.dimensions.impactAndMetrics - baseA.dimensions.impactAndMetrics,
    },
    {
      key: 'skillsAndDepth',
      label: 'Skills & Technical Depth',
      base: baseA.dimensions.skillsAndDepth,
      target: targetA.dimensions.skillsAndDepth,
      delta: targetA.dimensions.skillsAndDepth - baseA.dimensions.skillsAndDepth,
    },
    {
      key: 'structureAndCompleteness',
      label: 'Structure & Completeness',
      base: baseA.dimensions.structureAndCompleteness,
      target: targetA.dimensions.structureAndCompleteness,
      delta: targetA.dimensions.structureAndCompleteness - baseA.dimensions.structureAndCompleteness,
    },
  ];

  // Compare company archetype fit scores by id
  const baseCompanyMap = new Map(
    (baseA.companyRecommendations?.allCompanyTypes || []).map((c) => [c.id, c])
  );
  const companyDeltas = (targetA.companyRecommendations?.allCompanyTypes || []).map((targetComp) => {
    const baseComp = baseCompanyMap.get(targetComp.id);
    const baseFit = baseComp ? baseComp.fitPercentage : 0;
    return {
      id: targetComp.id,
      name: targetComp.name,
      baseFit,
      targetFit: targetComp.fitPercentage,
      delta: targetComp.fitPercentage - baseFit,
    };
  });

  // Skills diff
  const baseSkills = new Set(baseA.skills?.all || []);
  const targetSkills = new Set(targetA.skills?.all || []);
  const addedSkills = [...targetSkills].filter((s) => !baseSkills.has(s));
  const removedSkills = [...baseSkills].filter((s) => !targetSkills.has(s));
  const retainedSkills = [...targetSkills].filter((s) => baseSkills.has(s));

  // Recommendations diff (by title)
  const baseRecTitles = new Set((baseA.recommendations || []).map((r) => r.title));
  const targetRecTitles = new Set((targetA.recommendations || []).map((r) => r.title));
  const resolvedIssues = [...baseRecTitles].filter((t) => !targetRecTitles.has(t));
  const newlyIntroducedIssues = [...targetRecTitles].filter((t) => !baseRecTitles.has(t));
  const remainingIssues = [...targetRecTitles].filter((t) => baseRecTitles.has(t));

  // Quantified bullets & word count deltas
  const quantifiedDelta =
    (targetA.profile?.quantifiedPercentage || 0) - (baseA.profile?.quantifiedPercentage || 0);
  const wordCountDelta = (targetA.profile?.wordCount || 0) - (baseA.profile?.wordCount || 0);

  // Determine clear improvement verdict
  let verdict = 'unchanged';
  let verdictTitle = 'No Net Change';
  let verdictSummary = 'Both resumes achieved nearly identical overall and ATS scores.';

  if (overallDelta >= 5 && atsDelta >= 0) {
    verdict = 'improved';
    verdictTitle = 'Clearly Improved';
    verdictSummary = `Great progress! Overall quality rose by +${overallDelta}% and ATS compatibility changed by ${atsDelta >= 0 ? `+${atsDelta}` : atsDelta}%.`;
  } else if (overallDelta > 0 || atsDelta >= 5) {
    verdict = 'slightly_improved';
    verdictTitle = overallDelta > 0 ? 'Modestly Improved' : 'ATS Improved';
    verdictSummary = `Overall score changed by ${overallDelta >= 0 ? `+${overallDelta}` : overallDelta}% and ATS score changed by ${atsDelta >= 0 ? `+${atsDelta}` : atsDelta}%.`;
  } else if (overallDelta <= -5 || (overallDelta < 0 && atsDelta < 0)) {
    verdict = 'declined';
    verdictTitle = 'Score Dropped — Review Regressions';
    verdictSummary = `The second resume scored lower (${overallDelta}% overall, ${atsDelta >= 0 ? `+${atsDelta}` : atsDelta}% ATS). Check removed skills, metrics, or sections below.`;
  } else if (overallDelta !== 0 || atsDelta !== 0) {
    verdict = 'mixed';
    verdictTitle = 'Mixed Changes';
    verdictSummary = `Some areas improved while others dipped (${overallDelta >= 0 ? `+${overallDelta}` : overallDelta}% overall, ${atsDelta >= 0 ? `+${atsDelta}` : atsDelta}% ATS).`;
  }

  return {
    verdict,
    verdictTitle,
    verdictSummary,
    metrics: {
      baseOverall: baseA.overallScore,
      targetOverall: targetA.overallScore,
      overallDelta,
      baseAts,
      targetAts,
      atsDelta,
      baseGrade: baseA.grade,
      targetGrade: targetA.grade,
      quantifiedDelta,
      wordCountDelta,
    },
    dimensionDeltas,
    companyDeltas,
    skillsDiff: {
      added: addedSkills,
      removed: removedSkills,
      retainedCount: retainedSkills.length,
    },
    recommendationsDiff: {
      resolved: resolvedIssues,
      newlyIntroduced: newlyIntroducedIssues,
      remaining: remainingIssues,
    },
  };
}
