// Meta API Response Data
const metaAPIData = {
    recommendations: [
        {
            type: "ADVANTAGE_PLUS_AUDIENCE",
            lift_estimate: "リンククリックの単価を18%削減",
            body: "Advantage+ オーディエンスでは、パフォーマンスを改善できる可能性が高い場合、一部の設定に関して設定範囲を超えて広告が表示されます。引き続き、広告が表示される地域や最低年齢を制限することはできます。",
            opportunity_score_lift: "1"
        },
        {
            type: "REELS_PC_RECOMMENDATION",
            lift_estimate: "結果の単価を8%削減",
            body: "リール広告に音声付きのフルスクリーン縦型動画(9:16)を含めることで、パフォーマンスの改善が見込めます。",
            opportunity_score_lift: "1"
        },
        {
            type: "ADVANTAGE_PLUS_AUDIENCE",
            lift_estimate: "結果の単価を14.8%削減",
            body: "Advantage+ オーディエンスでは、パフォーマンスを改善できる可能性が高い場合、一部の設定に関して設定範囲を超えて広告が表示されます。",
            opportunity_score_lift: "1"
        },
        {
            type: "FRAGMENTATION",
            lift_estimate: "リンククリックの単価を13%削減",
            body: "2件の広告セットは設定とオーディエンスは類似していますが、クリエイティブが異なっています。このため、広告セットを結合した場合よりトラフィックが少なくなる場合があります。",
            opportunity_score_lift: "1"
        },
        {
            type: "PERFORMANT_CREATIVE_REELS_OPT_IN",
            lift_estimate: "結果の単価を1.4削減",
            body: "これらの広告には、リール配置に効果的なメディアが含まれており、見た人がアクションを実行する可能性が高いです。フルスクリーンの縦型動画(アスペクト比9:16)を使用する音声付きのリール動画はその他の動画や画像と比較してパフォーマンスが高くなっています。",
            opportunity_score_lift: "2"
        },
        {
            type: "AD_LIFT_RECALL_OPTIMIZATION_GOAL",
            lift_estimate: "ブランドの認知度をアップ",
            body: "広告想起リフトを最大化のパフォーマンス目標で新しい認知度アップキャンペーンを作成して、より多くの人にあなたのブランドを覚えてもらいましょう。",
            opportunity_score_lift: "1"
        }
    ],
    
    adsLibrary: [
        {
            id: "1952735445583349",
            page_name: "Worth reading",
            ad_creative_title: "🔥NEW POPULAR READ🔥",
            ad_creative_body: "\"Who did this to you?!\" my fated mate growled, wiping blood from my lip. I smiled through the sting. Telling him it was our Luna, my stepmother, would ruin everything...",
            ad_delivery_start: "2025-11-01",
            ad_delivery_stop: "2025-11-02",
            target_gender: "Women",
            target_ages: "18-65",
            eu_total_reach: 26,
            platforms: ["facebook", "instagram", "audience_network", "messenger"],
            languages: ["en"],
            snapshot_url: "https://www.facebook.com/ads/archive/render_ad/?id=1952735445583349"
        },
        {
            id: "1972813030285234",
            page_name: "Romance drama",
            ad_creative_title: "Deadbeat Dad can't afford me, or my baby.",
            ad_creative_body: "Heiress Iris gave up her family fortune to marry Dorian, a poor average-joe. Three years later, she's about to welcome her first child, when suddenly, her crazy control-freak mother-in-law (Tessa) insists the hospital she's staying at is too expensive...",
            ad_delivery_start: "2025-11-12",
            ad_delivery_stop: "2025-11-12",
            target_gender: "Women",
            target_ages: "18-65",
            eu_total_reach: 5,
            platforms: ["facebook", "instagram"],
            languages: ["en"],
            snapshot_url: "https://www.facebook.com/ads/archive/render_ad/?id=1972813030285234"
        }
    ]
};

// Type labels in Japanese
const recommendationTypeLabels = {
    "ADVANTAGE_PLUS_AUDIENCE": "Advantage+ オーディエンス",
    "REELS_PC_RECOMMENDATION": "リール広告最適化",
    "FRAGMENTATION": "広告セット統合",
    "PERFORMANT_CREATIVE_REELS_OPT_IN": "高パフォーマンスクリエイティブ",
    "AD_LIFT_RECALL_OPTIMIZATION_GOAL": "ブランド認知度向上"
};

// Get icon for recommendation type
function getRecommendationIcon(type) {
    const icons = {
        "ADVANTAGE_PLUS_AUDIENCE": "🎯",
        "REELS_PC_RECOMMENDATION": "📱",
        "FRAGMENTATION": "🔗",
        "PERFORMANT_CREATIVE_REELS_OPT_IN": "⭐",
        "AD_LIFT_RECALL_OPTIMIZATION_GOAL": "📈"
    };
    return icons[type] || "💡";
}
