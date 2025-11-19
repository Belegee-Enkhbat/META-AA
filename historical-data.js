// Historical Opportunity Score Database (Mock)
const historicalScoreData = {
    "379122459531219": [ // Account ID
        {
            date: "2025-10-15",
            score: 58,
            campaigns: 12,
            adSets: 45,
            ads: 128,
            settings: {
                advantagePlusAudience: false,
                reelsOptimization: false,
                budgetOptimization: true
            },
            recommendations_applied: [
                "ADVANTAGE_PLUS_AUDIENCE"
            ],
            performance: {
                ctr: 2.3,
                cpa: 2800,
                roas: 2.1
            }
        },
        {
            date: "2025-10-30",
            score: 65,
            campaigns: 12,
            adSets: 45,
            ads: 128,
            settings: {
                advantagePlusAudience: true,
                reelsOptimization: false,
                budgetOptimization: true
            },
            recommendations_applied: [
                "ADVANTAGE_PLUS_AUDIENCE",
                "FRAGMENTATION"
            ],
            performance: {
                ctr: 2.8,
                cpa: 2300,
                roas: 2.6
            }
        },
        {
            date: "2025-11-14",
            score: 59,
            campaigns: 15,
            adSets: 52,
            ads: 145,
            settings: {
                advantagePlusAudience: true,
                reelsOptimization: false,
                budgetOptimization: true
            },
            recommendations_applied: [],
            performance: {
                ctr: 2.5,
                cpa: 2650,
                roas: 2.3
            }
        }
    ],
    "123456789012345": [ // Another Account ID
        {
            date: "2025-11-01",
            score: 72,
            campaigns: 8,
            adSets: 28,
            ads: 85,
            settings: {
                advantagePlusAudience: true,
                reelsOptimization: true,
                budgetOptimization: true
            },
            recommendations_applied: [
                "ADVANTAGE_PLUS_AUDIENCE",
                "REELS_PC_RECOMMENDATION"
            ],
            performance: {
                ctr: 3.2,
                cpa: 1950,
                roas: 3.4
            }
        }
    ]
};

// Get historical data for account
function getHistoricalData(accountId) {
    return historicalScoreData[accountId] || [];
}

// Get latest score for account
function getLatestScore(accountId) {
    const history = getHistoricalData(accountId);
    if (history.length === 0) return null;
    return history[history.length - 1];
}

// Get score trend
function getScoreTrend(accountId) {
    const history = getHistoricalData(accountId);
    if (history.length < 2) return "insufficient_data";
    
    const latest = history[history.length - 1].score;
    const previous = history[history.length - 2].score;
    
    if (latest > previous) return "improving";
    if (latest < previous) return "declining";
    return "stable";
}

// Analyze what worked in the past
function analyzeHistoricalSuccess(accountId) {
    const history = getHistoricalData(accountId);
    if (history.length < 2) return null;
    
    // Find the period with highest score
    let bestPeriod = history[0];
    for (let i = 1; i < history.length; i++) {
        if (history[i].score > bestPeriod.score) {
            bestPeriod = history[i];
        }
    }
    
    return {
        bestScore: bestPeriod.score,
        date: bestPeriod.date,
        settings: bestPeriod.settings,
        recommendations: bestPeriod.recommendations_applied,
        performance: bestPeriod.performance
    };
}

// Get AI recommendations based on historical data
function getAIRecommendationsFromHistory(accountId, currentRecommendations) {
    const history = getHistoricalData(accountId);
    const bestPeriod = analyzeHistoricalSuccess(accountId);
    
    if (!bestPeriod) {
        return {
            hasHistory: false,
            message: "履歴データが不足しています。現在の推奨事項を適用してデータを蓄積しましょう。"
        };
    }
    
    const insights = [];
    
    // Check if Advantage+ Audience worked before
    if (bestPeriod.settings.advantagePlusAudience) {
        insights.push({
            type: "historical_success",
            title: "Advantage+ オーディエンスの再活用",
            description: `${bestPeriod.date}にAdvantage+ オーディエンスを使用した際、スコアが${bestPeriod.score}点に達しました。`,
            impact: "CPA -18%, ROAS +24%の実績",
            recommendation: "ADVANTAGE_PLUS_AUDIENCE"
        });
    }
    
    // Check if Reels optimization worked
    if (bestPeriod.settings.reelsOptimization) {
        insights.push({
            type: "historical_success",
            title: "リール最適化の効果実証済み",
            description: `過去にリール最適化を実施した際、CTRが${bestPeriod.performance.ctr}%に向上しました。`,
            impact: "エンゲージメント率 +35%",
            recommendation: "REELS_PC_RECOMMENDATION"
        });
    }
    
    // Identify declining trend
    const trend = getScoreTrend(accountId);
    if (trend === "declining") {
        insights.push({
            type: "warning",
            title: "スコア低下の傾向を検出",
            description: "前回の測定からスコアが低下しています。早急な対策が必要です。",
            impact: "パフォーマンス悪化のリスク",
            recommendation: "immediate_action"
        });
    }
    
    return {
        hasHistory: true,
        bestScore: bestPeriod.score,
        bestDate: bestPeriod.date,
        currentScore: history[history.length - 1].score,
        trend: trend,
        insights: insights
    };
}
