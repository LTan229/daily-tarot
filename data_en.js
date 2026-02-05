const data = [
    // Major Arcana
    {
        quote: "**The Fool** Upright\n\nBeginnings, freedom, innocence, originality, adventure, idealism, spontaneity",
    },
    {
        quote: "**The Fool** Reversed\n\nRecklessness, carelessness, distraction, naivety, foolishness, gullibility, obtuseness, dullness",
    },
    {
        quote: "**Magician** Upright\n\nWillpower, Desire, Resourcefulness, Skills, Abilities, Focus, Performance",
    },
    {
        quote: "**Magician** Reversed\n\nManipulation, cunning, scheming, wasting talent, illusion, deception",
    },
    {
        quote: "**The High Priestess** Upright\n\nUnconsciousness, intuition, mystery, spirituality, higher power, inner voice",
    },
    {
        quote: "**The High Priestess** Reversed\n\nRepressed intuitions, hidden motives, superficiality, confusion, cognitive dissonance.",
    },
    {
        quote: "**Empress** Upright\n\nDivine femininity, sensuality, fertility, nurturing, creativity, beauty, abundance, nature",
    },
    {
        quote: "**Empress** Reversed\n\nInsecurity, tyranny, negligence, suffocation, lack of growth, lack of progress",
    },
    {
        quote: "**The Emperor** Upright\n\nStability, structure, protection, authority, control, practicality, focus, discipline",
    },
    {
        quote: "**The Emperor** Reversed\n\nTyrant, domineering, rigid, stubborn, lacking discipline, reckless.",
    },
    {
        quote: "**The Pope** Upright\n\nTradition, social groups, conventions, conformity, education, knowledge, faith",
    },
    {
        quote: "**The Pope** Reversed\n\nRebellion, unconventionality, breaking the rules, new methods, ignorance",
    },
    {
        quote: "**The Lovers** Upright\n\nLove, union, partnership, relationship, choice, romance, balance, unity",
    },
    {
        quote: "**The Lovers** Reversed\n\nDisharmony, imbalance, conflict, detachment, wrong choice, indecisiveness",
    },
    {
        quote: "**Tank (The Chariot)** Upright\n\nSuccess, ambition, determination, willpower, self-control, self-discipline, focus",
    },
    {
        quote: "**Tank (The Chariot)** Reversed\n\nPowerful, directionless, uncontrolled, weak, aggressive, obstructive.",
    },
    {
        quote: "**Strength** Upright\n\nCourage, bravery, confidence, compassion, inner strength",
    },
    {
        quote: "**Strength** Reversed\n\nSelf-doubt, weakness, low confidence, inadequacy, timidity, stubbornness",
    },
    {
        quote: "**Hermit** Upright\n\nSelf-reflection, introspection, contemplation, withdrawal, solitude, self-discovery",
    },
    {
        quote: "**Hermit** Reversed\n\nLoneliness, isolation, seclusion, antisocial behavior, rejection, reintegration into society",
    },
    {
        quote: "**Wheel of Fortune** Upright\n\nChange, Cycles, Fate, Decisive Moments, Luck, Wealth, Unexpected Events",
    },
    {
        quote: "**Wheel of Fortune** Reversed\n\nBad luck, lack of control, obsession with control, unwelcome changes, delays.",
    },
    {
        quote: "**Justice** Upright\n\nJustice, Karma, Consequences, Responsibility, Law, Truth, Honesty, Integrity, Cause and Effect",
    },
    {
        quote: "**Justice** Reversed\n\nInjustice, revenge, dishonesty, corruption, dishonesty, unfairness, shirking responsibility",
    },
    {
        quote: "**The Hanged Man** Upright\n\nSacrifice, waiting, uncertainty, lack of direction, perspective, contemplation",
    },
    {
        quote: "**The Hanged Man** Reversed\n\nProcrastination, indifference, stagnation, avoidance of sacrifice, apathy",
    },
    {
        quote: "**Grim Reaper (Death)** Upright\n\nTransformation, Ending, Change, Transition, Letting Go, Release",
    },
    {
        quote: "**Grim Reaper (Death)** Reversed\n\nFear of change, repetition of negative patterns, resistance to change, stagnation, decay.",
    },
    {
        quote: "**Moderation** Upright\n\nBalance, peace, patience, moderation, tranquility, serenity, harmony, peace",
    },
    {
        quote: "**Moderation** Reversed\n\nImbalance, excess, extremes, disharmony, recklessness, haste",
    },
    {
        quote: "**Demon (The Devil)** Upright\n\nOppression, addiction, obsession, dependence, excess, weakness, limitation",
    },
    {
        quote: "**Demon (The Devil)** Reversed\n\nIndependence, freedom, revelation, release, regaining power, regaining control",
    },
    {
        quote: "**Tower** Upright\n\nDisaster, destruction, upheaval, trauma, sudden change, chaos",
    },
    {
        quote: "**Tower** Reversed\n\nAvoiding disaster, delaying the inevitable, resisting change.",
    },
    {
        quote: "**Star** Upright\n\nHope, inspiration, initiative, faith, renewal, healing, revival",
    },
    {
        quote: "**Star** Reversed\n\nDespair, hopelessness, negativity, lack of confidence, frustration",
    },
    {
        quote: "**Moon** Upright\n\nIllusion, intuition, uncertainty, confusion, complexity, mystery, unconsciousness",
    },
    {
        quote: "**Moon** Reversed\n\nFear, Deception, Anxiety, Misunderstanding, Misinterpretation, Clarity, Understanding",
    },
    {
        quote: "**Sun** Upright\n\nHappiness, Success, Optimism, Vitality, Joy, Confidence, Truth",
    },
    {
        quote: "**Sun** Reversed\n\nHappiness is hindered, excessive enthusiasm, pessimism, unrealistic expectations, arrogance.",
    },
    {
        quote: "**Trial (Judgement)** Upright\n\nSelf-evaluation, awakening, renewal, purpose, reflection, reckoning",
    },
    {
        quote: "**Trial (Judgement)** Reversed\n\nSelf-doubt, lack of self-awareness, failure to learn from mistakes, self-loathing.",
    },
    {
        quote: "**World** Upright\n\nCompletion, achievement, sense of accomplishment, sense of belonging, wholeness, harmony",
    },
    {
        quote: "**World** Reversed\n\nLack of a sense of closure, lack of a sense of accomplishment, feeling incomplete, emptiness.",
    },

    // Wands
    {
        quote: "**Ace of Wands** Upright\n\nInspiration, creative sparks, new ideas, new passion, enthusiasm, vitality",
    },
    {
        quote: "**Ace of Wands** Reversed\n\nDelay, obstruction, lack of passion, lack of vitality, hesitation, creative blockage.",
    },
    {
        quote: "**Two of Wands** Upright\n\nPlanning, First Step, Making a Decision, Leaving a Comfortable Feeling, Taking Risks",
    },
    {
        quote: "**Two of Wands** Reversed\n\nPoor planning, overanalysis, inaction, caution, risk aversion.",
    },
    {
        quote: "**Three of Wands** Upright\n\nMotivation, Confidence, Expansion, Growth, Vision, Outlook",
    },
    {
        quote: "**Three of Wands** Reversed\n\nRestriction, limitation, lack of progress, obstacles, delays, setbacks",
    },
    {
        quote: "**Four of Wands** Upright\n\nCommunity, family, celebration, gathering, stability, sense of belonging",
    },
    {
        quote: "**Four of Wands** Reversed\n\nLack of support, instability, feeling unwelcome, temporary, lack of roots, family conflict.",
    },
    {
        quote: "**Five of Wands** Upright\n\nConflict, competition, debate, aggression, tension, opponent, internal conflict.",
    },
    {
        quote: "**Five of Wands** Reversed\n\nEnd of conflict, cooperation, agreement, truce, harmony, peace, avoidance of conflict.",
    },
    {
        quote: "**Six of Wands** Upright\n\nSuccess, victory, reward, recognition, praise, honor, pride",
    },
    {
        quote: "**Six of Wands** Reversed\n\nFailure, lack of recognition, no reward, lack of achievement",
    },
    {
        quote: "**Seven of Wands** Upright\n\nProtect yourself, stand up for yourself, protect your territory.",
    },
    {
        quote: "**Seven of Wands** Reversed\n\nGiving up, admitting defeat, giving in, lack of confidence, surrendering",
    },
    {
        quote: "**Eight of Wands** Upright\n\nMovement, speed, progress, quick decisions, sudden changes, excitement",
    },
    {
        quote: "**Eight of Wands** Reversed\n\nWaiting, slowness, confusion, delay, loss of motivation, haste, unpreparedness",
    },
    {
        quote: "**Nine of Wands** Upright\n\nFinal stance, perseverance, willpower, resilience, approaching success, fatigue",
    },
    {
        quote: "**Nine of Wands** Reversed\n\nStubbornness, rigidity, defensiveness, refusal to compromise, abandonment",
    },
    {
        quote: "**Ten of Wands** Upright\n\nburden, responsibility, duty, pressure, exhaustion, struggle",
    },
    {
        quote: "**Ten of Wands** Reversed\n\nNot letting go, bearing too much responsibility, collapse, collapse",
    },
    {
        quote: "**Page of the Scepter** Upright\n\nAdventure, excitement, fresh ideas, cheerfulness, energy, fearlessness, extroversion",
    },
    {
        quote: "**Page of the Scepter** Reversed\n\nHaste, impatience, lack of ideas, temper tantrums, laziness, boredom, unreliability, and mental distress.",
    },
    {
        quote: "**Knight of the Staff** Upright\n\nCourage, energy, charm, heroism, rebellion, short temper, free spirit",
    },
    {
        quote: "**Knight of the Staff** Reversed\n\nArrogance, recklessness, impatience, lack of self-control, passivity, fickleness, domineering.",
    },
    {
        quote: "**Queen of Wands** Upright\n\nConfidence, passion, determination, sociability, charm, liveliness, optimism",
    },
    {
        quote: "**Queen of Wands** Reversed\n\nDemanding, vengeful, lacking self-confidence, jealous, selfish, moody, bullying.",
    },
    {
        quote: "**King of the Scepter** Upright\n\nLeadership, vision, big picture, control, bold decision-making, boldness, optimism",
    },
    {
        quote: "**King of the Scepter** Reversed\n\nA powerful, domineering, tyrannical, malicious, powerless, ineffective, and weak leader.",
    },

    // Cups
    {
        quote: "**Ace of Cups** Upright\n\nLove, new feelings, emotional awakening, creativity, spirituality, intuition",
    },
    {
        quote: "**Ace of Cups** Reversed\n\nIndifference, emptiness, emotional loss, stifled creativity, feeling unloved.",
    },
    {
        quote: "**Two of Cups** Upright\n\nUnity, partnership, attraction, connection, close ties, united forces, mutual respect",
    },
    {
        quote: "**Two of Cups** Reversed\n\nSeparation, rejection, division, imbalance, tension, poor communication, withdrawal.",
    },
    {
        quote: "**Three of Cups** Upright\n\nFriendship, community, gatherings, celebrations, group activities, social events",
    },
    {
        quote: "**Three of Cups** Reversed\n\nGossip, scandals, excess, isolation, loneliness, solitude, unbalanced social life",
    },
    {
        quote: "**Four of Cups** Upright\n\nIndifference, contemplation, feeling isolated, depression, boredom, dissatisfaction.",
    },
    {
        quote: "**Four of Cups** Reversed\n\nClarity, Consciousness, Acceptance, Choosing Happiness, Depression, Negativity",
    },
    {
        quote: "**Five of Cups** Upright\n\nLoss, sadness, disappointment, mourning, dissatisfaction",
    },
    {
        quote: "**Five of Cups** Reversed\n\nAcceptance, moving forward, finding peace, contentment, seeing the positive side.",
    },
    {
        quote: "**Six of Cups** Upright\n\nNostalgia, reminiscence, familiarity, healing, comfort, sentimentality, joy",
    },
    {
        quote: "**Six of Cups** Reversed\n\nTrapped, Moving Forward, Leaving Home, Independence",
    },
    {
        quote: "**Seven of Cups** Upright\n\nChoice, finding a goal, fantasy, daydreaming, wishful thinking, indecisiveness",
    },
    {
        quote: "**Seven of Cups** Reversed\n\nLack of goal, confusion, disorientation, distraction, clarity, making a choice",
    },
    {
        quote: "**Eight of Cups** Upright\n\nGiving up, walking away, letting go, seeking the truth, staying.",
    },
    {
        quote: "**Eight of Cups** Reversed\n\nStagnation, monotony, limited acceptance, avoidance, fear of change, being in a bad situation.",
    },
    {
        quote: "**Nine of Cups** Upright\n\nWishes come true, fulfillment, success, achievement, recognition, happiness",
    },
    {
        quote: "**Nine of Cups** Reversed\n\nUnhappiness, lack of satisfaction, disappointment, poor grades, arrogance, snobbery.",
    },
    {
        quote: "**Ten of Cups** Upright\n\nHappiness, homecoming, satisfaction, emotional stability, security, family harmony",
    },
    {
        quote: "**Ten of Cups** Reversed\n\nUnpleasant home, separation, family conflict, disharmony, isolation",
    },
    {
        quote: "**Page of the Holy Grail** Upright\n\nIdealism, Sensitivity, Dreamer, Naïve",
    },
    {
        quote: "**Page of the Holy Grail** Reversed\n\nEmotionally fragile, immature, ignoring the inner child, escaping reality, insecurity.",
    },
    {
        quote: "**Knight of Cups** Upright\n\nIdealist, fascinated by art, elegant, tactful, diplomatic, mediator, negotiator",
    },
    {
        quote: "**Knight of Cups** Reversed\n\nDisappointment, temper tantrums, mood swings, confusion, avoidance of conflict, vanity.",
    },
    {
        quote: "**Queen of Cups** Upright\n\nCompassion, warmth, kindness, intuition, support",
    },
    {
        quote: "**Queen of Cups** Reversed\n\nInsecurity, giving too much, oversensitivity, neediness, vulnerability, dependence",
    },
    {
        quote: "**King of Cups** Upright\n\nWise, diplomatic, balance between mind and heart, loyalty",
    },
    {
        quote: "**King of Cups** Reversed\n\nFeeling lost, anxious, indifferent, repressed, withdrawn, controlling, selfish.",
    },

    // Swords
    {
        quote: "**Sword Ace** Upright\n\nClarity, breakthrough, new ideas, focus, vision, strength, truth",
    },
    {
        quote: "**Sword Ace** Reversed\n\nConfusion, poor communication, hostility, dispute, destruction.",
    },
    {
        quote: "**Sword Two** Upright\n\nStalemate, difficult choice, dilemma, denial, hidden message",
    },
    {
        quote: "**Sword Two** Reversed\n\nIndecisiveness, hesitation, anxiety, making the wrong choice, the truth coming to light.",
    },
    {
        quote: "**Sword Three** Upright\n\nHeartbreak, separation, sadness, anxiety, loss, trauma, tears",
    },
    {
        quote: "**Sword Three** Reversed\n\nHealing, forgiveness, restoration, reconciliation, and emotional repression.",
    },
    {
        quote: "**Sword Four** Upright\n\nRest, relaxation, peace, protection, healing, self-protection, and restoration of vitality.",
    },
    {
        quote: "**Sword Four** Reversed\n\nRecovery, awakening, re-entering the world, escaping isolation, restlessness, and fatigue.",
    },
    {
        quote: "**Sword Five** Upright\n\nDisputes, disputes, aggression, bullying, intimidation, conflict, hostility, pressure",
    },
    {
        quote: "**Sword Five** Reversed\n\nReconciliation, resolution, compromise, revenge, regret, remorse, minimizing losses",
    },
    {
        quote: "**Sword Six** Upright\n\nContinue forward, leave, stay, distance, learn from mistakes",
    },
    {
        quote: "**Sword Six** Reversed\n\nDwelling on the past, repeating the same mistakes, avoiding problems, getting into a predicament.",
    },
    {
        quote: "**Seven Swords** Upright\n\nLies, trickery, strategy, resourcefulness, stealth, cunning",
    },
    {
        quote: "**Seven Swords** Reversed\n\nRepentance, conscience, regret, malice, truth",
    },
    {
        quote: "**Sword Eight** Upright\n\nTrapped, restricted, victimized, paralyzed, helpless, powerless, imprisoned",
    },
    {
        quote: "**Sword Eight** Reversed\n\nFreedom, Release, Control, Survivor, Fear, Surrender",
    },
    {
        quote: "**Sword Nine** Upright\n\nFear, anxiety, negativity, breakdown, despair, nightmares, isolation",
    },
    {
        quote: "**Sword Nine** Reversed\n\nRecovery, learning to cope, seeking help, shame, guilt, psychological problems.",
    },
    {
        quote: "**Sword Ten** Upright\n\nDestruction, failure, pain, collapse, exhaustion, dead end, victimization, betrayal",
    },
    {
        quote: "**Sword Ten** Reversed\n\nSurvival, Improvement, Healing, Lessons Learned, Despair, Relapse",
    },
    {
        quote: "**Sword Attendant** Upright\n\nCurious, witty, talkative, sociable, inspired, alert, vigilant, quick-witted",
    },
    {
        quote: "**Sword Attendant** Reversed\n\nDisorganization, cynicism, sarcasm, gossip, insult, rudeness, lack of planning",
    },
    {
        quote: "**Sword Knight** Upright\n\nConfident, direct, impatient, intelligent, bold, focused, perfectionist, ambitious.",
    },
    {
        quote: "**Sword Knight** Reversed\n\nRude, inflexible, tough, bullying, belligerent, vicious, ruthless, arrogant",
    },
    {
        quote: "**Queen of the Sword** Upright\n\nHonesty, independence, principledness, fairness, constructive criticism, objectivity, insight.",
    },
    {
        quote: "**Queen of the Sword** Reversed\n\nPessimistic, malicious, manipulative, harsh, bitter, cruel, deceptive, ruthless.",
    },
    {
        quote: "**King of the Sword** Upright\n\nRationality, Authority, Discipline, Integrity, Morality, Seriousness, High Standards",
    },
    {
        quote: "**King of the Sword** Reversed\n\nIrrational, dictator, oppressive, controlling, ruthless, dishonest.",
    },

    // Pentacles
    {
        quote: "**Star Coin First Card** Upright\n\nNew opportunities, resources, abundance, prosperity, security, stability, performance",
    },
    {
        quote: "**Star Coin First Card** Reversed\n\nMissed opportunities, scarcity, insufficiency, instability, stinginess, wrong investments.",
    },
    {
        quote: "**Two Star Coins** Upright\n\nBalanced resources, adaptation, resourcefulness, flexibility, and resource enhancement.",
    },
    {
        quote: "**Two Star Coins** Reversed\n\nUnbalanced, disorganized, overburdened, messy, chaotic, excessive expansion.",
    },
    {
        quote: "**Three Coins** Upright\n\nTeamwork, shared goals, collaboration, apprenticeship, effort, focus",
    },
    {
        quote: "**Three Coins** Reversed\n\nLack of cohesion, lack of teamwork, indifference, lack of motivation, conflict, ego, competition.",
    },
    {
        quote: "**Four Coins** Upright\n\nPossessiveness, insecurity, stinginess, stability, security, wealth, thrift, boundaries.",
    },
    {
        quote: "**Four Coins** Reversed\n\nGenerosity, giving, consumption, openness, financial insecurity, reckless spending.",
    },
    {
        quote: "**Five Coins** Upright\n\nDifficulty, loss, isolation, feeling abandoned, adversity, struggle, unemployment, alienation, shame.",
    },
    {
        quote: "**Five Coins** Reversed\n\nPositive change, recovery from loss, overcoming adversity, forgiveness, feeling welcomed.",
    },
    {
        quote: "**Six Coins** Upright\n\nGenerosity, charity, community, material assistance, support, sharing, giving and receiving, gratitude",
    },
    {
        quote: "**Six Coins** Reversed\n\nPower dynamics, abuse of generosity, accompanying gifts, inequality, extortion.",
    },
    {
        quote: "**Seven Coins** Upright\n\nHarvest, reward, result, growth, progress, perseverance, patience, plan",
    },
    {
        quote: "**Seven Coins** Reversed\n\nUnfinished work, procrastination, low effort, waste, lack of growth, frustration, impatience",
    },
    {
        quote: "**Eight Coins** Upright\n\nSkills, talents, quality, high standards, professional knowledge, mastery, commitment, dedication, achievement",
    },
    {
        quote: "**Eight Coins** Reversed\n\nLack of quality, rushed work, bad reputation, lack of motivation, mediocrity, laziness, low skills",
    },
    {
        quote: "**Nine Coins** Upright\n\nRewarding effort, success, achievement, independence, leisure, material security, self-sufficiency",
    },
    {
        quote: "**Nine Coins** Reversed\n\nBeing protected, material instability, disregard for consequences.",
    },
    {
        quote: "**Ten Star Coins** Upright\n\nInheritance, roots, family, ancestors, inheritance, unexpected wealth, privilege, wealth, stability, tradition",
    },
    {
        quote: "**Ten Star Coins** Reversed\n\nFamily disputes, bankruptcy, debts, fleeting success, financial conflicts, instability, breaking with tradition",
    },
    {
        quote: "**Star Coin Squire** Upright\n\nAmbition, diligence, goal-oriented, planner, studious, down-to-earth, loyalty, faithfulness, reliability",
    },
    {
        quote: "**Star Coin Squire** Reversed\n\nFoolish, immature, lazy, poor grades, procrastination, missed opportunities, bad prospects.",
    },
    {
        quote: "**Knight of Pentacles** Upright\n\nPractical, reliable, efficient, persevering, slow and steady, diligent, loyal, patient, conservative.",
    },
    {
        quote: "**Knight of Pentacles** Reversed\n\nWorkaholic, lazy, dull, bored, passive, cheap, irresponsible, gambler, risky investment.",
    },
    {
        quote: "**Queen of Coins** Upright\n\nGenerosity, care, nurturing, home, business acumen, practicality, comfort, passion, wisdom, luxury",
    },
    {
        quote: "**Queen of Coins** Reversed\n\nSelfishness, disheveled appearance, jealousy, insecurity, greed, materialism, gold prospector, intolerance.",
    },
    {
        quote: "**King of Coins** Upright\n\nAbundance, prosperity, security, ambition, kindness, preference for sons over daughters, protectiveness, sensibility, reliability",
    },
    {
        quote: "**King of Coins** Reversed\n\nGreed, materialism, waste, poor financial decisions, gamblers, possessiveness.",
    },
];
