export interface QuizQuestion {
    question: string;
    options: string[];
    correct: number;
    explanation: string;
}

export const quizData: QuizQuestion[] = [
    {
        question: "What is the primary purpose of a Demand-Side Platform (DSP)?",
        options: [
            "To help publishers sell their ad inventory at maximum price",
            "To allow advertisers to buy inventory across multiple ad exchanges from a single interface",
            "To store and organize user data for analytics purposes",
            "To serve ads directly to users' browsers"
        ],
        correct: 1,
        explanation: "A DSP is a platform that allows media buyers (advertisers and agencies) to run advertising campaigns and buy inventory from various ad exchanges and SSPs through a single interface. DSPs utilize real-time bidding (RTB) technology to facilitate efficient and targeted buying of ad space."
    },
    {
        question: "In Real-Time Bidding (RTB), approximately how long does the entire auction process take?",
        options: [
            "About 1-2 seconds",
            "About 500 milliseconds",
            "About 100-150 milliseconds",
            "About 10 seconds"
        ],
        correct: 2,
        explanation: "The RTB auction process typically takes 100-150 milliseconds — faster than the blink of an eye. This includes the time for the bid request, DSP evaluation, auction completion, and ad delivery to the user's browser."
    },
    {
        question: "What is the key difference between first-party and third-party cookies?",
        options: [
            "First-party cookies are created by the website you visit; third-party cookies are created by external domains",
            "First-party cookies last longer than third-party cookies",
            "Third-party cookies are more secure than first-party cookies",
            "There is no real difference between them"
        ],
        correct: 0,
        explanation: "First-party cookies are created by the domain (website) a user visits directly and are used to enhance user experience. Third-party cookies are created by domains other than the one being visited (like AdTech platforms) and are used for cross-site tracking and targeted advertising."
    },
    {
        question: "Which attribution model gives 100% credit to the last known referral before conversion (excluding direct visits)?",
        options: [
            "Last Click Attribution",
            "Linear Attribution",
            "Last Non-Direct Attribution",
            "Time Decay Attribution"
        ],
        correct: 2,
        explanation: "The Last Non-Direct Attribution model assigns 100% of a conversion to the last known referral that wasn't a direct visit. This model is useful because direct visits often don't represent the actual marketing touchpoint that influenced the conversion."
    },
    {
        question: "What does CPM stand for in advertising pricing?",
        options: [
            "Cost Per Message",
            "Cost Per Mille (cost per 1,000 impressions)",
            "Cost Per Month",
            "Cost Per Million"
        ],
        correct: 1,
        explanation: "CPM stands for Cost Per Mille, where 'mille' is Latin for one thousand. It refers to the cost per 1,000 impressions. We use thousands instead of individual impressions because the price per impression is very small and would be inconvenient from an accounting perspective."
    },
    {
        question: "What is the primary advantage of header bidding over the traditional waterfall method?",
        options: [
            "It loads ads faster on the page",
            "It allows all demand partners to bid simultaneously in real-time",
            "It requires less JavaScript code",
            "It works better on mobile devices"
        ],
        correct: 1,
        explanation: "Header bidding allows publishers to simultaneously solicit bids from multiple demand sources before their ad server makes a decision. This levels the playing field and increases competition, often resulting in higher CPMs compared to the sequential waterfall method where demand sources bid one after another."
    },
    {
        question: "In a second-price auction, what does the winning bidder actually pay?",
        options: [
            "The full amount of their bid",
            "Half of their bid amount",
            "$0.01 more than the second-highest bid",
            "The average of all bids"
        ],
        correct: 2,
        explanation: "In a second-price auction (also known as a Vickrey auction), the highest bidder wins but pays just $0.01 more than the second-highest bid. This final amount is known as the clearing price. For example, if Bidder A offers $5.00 and Bidder B offers $4.00, Bidder A wins but pays only $4.01."
    },
    {
        question: "What is the main purpose of a Data Management Platform (DMP)?",
        options: [
            "To create and serve advertisements",
            "To collect, store, and organize data for enhanced targeting and analytics",
            "To manage website content",
            "To process payments for advertising campaigns"
        ],
        correct: 1,
        explanation: "A DMP is software that collects, stores, and organizes data from multiple sources including websites, mobile apps, and advertising campaigns. Advertisers, agencies, and publishers use DMPs to enhance ad targeting, conduct advanced analytics, perform look-alike modeling, and support audience extension."
    },
    {
        question: "What does 'frequency capping' refer to in digital advertising?",
        options: [
            "Limiting the total budget spent on a campaign",
            "Limiting the number of times the same ad is shown to a given visitor",
            "Setting a maximum CPM price",
            "Controlling how fast ads load on a page"
        ],
        correct: 1,
        explanation: "Frequency capping involves limiting the number of times the same ad is shown to a given visitor (e.g., three impressions per visitor per 24 hours). It's important because it limits budget waste, helps improve a campaign's overall reach, and prevents 'overexposure' — a user's frustration over seeing the same ad multiple times."
    },
    {
        question: "Which of the following is NOT a type of ad inventory mentioned in the AdTech Book?",
        options: [
            "Premium inventory",
            "Remnant inventory",
            "Long-tail inventory",
            "Exclusive inventory"
        ],
        correct: 3,
        explanation: "The AdTech Book describes three main types of ad inventory: Premium inventory (most valuable, high-traffic placements), Remnant inventory (leftover inventory publishers sell for less than standard price), and Long-tail inventory (found on small sites and blogs). 'Exclusive inventory' is not one of the standard categories."
    },
    {
        question: "What is the purpose of bid shading in first-price auctions?",
        options: [
            "To hide bid amounts from competitors",
            "To estimate the optimal bid price close to what would be paid in a second-price auction",
            "To automatically increase bids when competition is high",
            "To prevent fraud in the bidding process"
        ],
        correct: 1,
        explanation: "Bid shading uses algorithms to estimate the optimal bid price — close to what the advertiser would have paid in a second-price auction — by analyzing historical data, win rates, and market conditions. This helps advertisers avoid overpaying in first-price auctions where the winning bidder pays their full bid amount."
    },
    {
        question: "What is the key characteristic of native advertising?",
        options: [
            "It only appears on mobile devices",
            "It blends seamlessly with surrounding content",
            "It doesn't require user consent",
            "It's always cheaper than display ads"
        ],
        correct: 1,
        explanation: "Native ads are designed to blend seamlessly with surrounding content by matching the design, format, and behavior of the webpage, application, or platform. However, despite their integrated appearance, native ads must include a clear and prominent disclaimer indicating that they are paid advertisements."
    },
    {
        question: "What does OpenRTB provide to the AdTech industry?",
        options: [
            "A free DSP platform for small advertisers",
            "A common API specification for real-time bidding communication",
            "A database of publisher websites",
            "A certification program for AdTech professionals"
        ],
        correct: 1,
        explanation: "OpenRTB (formerly the OpenRTB Consortium) is a group led by the Interactive Advertising Bureau that defines a common API specification enabling seamless, automated communication between platforms for buying and selling digital media. It provides the shared 'language' that DSPs, SSPs, and ad exchanges use to trade ad impressions in real time."
    },
    {
        question: "What is the primary difference between deterministic and probabilistic matching in cross-device attribution?",
        options: [
            "Deterministic uses common identifiers like email; probabilistic uses statistical modeling and signals",
            "Deterministic is less accurate but has greater scale",
            "Probabilistic is only used for mobile devices",
            "There is no real difference between them"
        ],
        correct: 0,
        explanation: "Deterministic matching uses common identifiers (like email addresses, phone numbers) to accurately recognize users across devices, achieving 80-90% accuracy but with limited scale. Probabilistic matching uses various data points (IP address, location, behavior) with algorithms and statistical modeling to estimate user identity, offering greater scale but lower precision."
    },
    {
        question: "According to the AdTech Book, what is a 'viewable impression'?",
        options: [
            "An impression that was clicked by a user",
            "An impression that was actually seen by a real human, not a bot or hidden from view",
            "An impression that resulted in a conversion",
            "An impression served on a premium website"
        ],
        correct: 1,
        explanation: "A viewable impression is a metric used to determine whether an impression was actually seen by a real human or whether it was 'seen' by a bot or hidden from the user's view (for example, at the bottom of the page where the user doesn't scroll). This helps distinguish quality impressions from wasted ad spend."
    }
];

export const TOTAL_PER_QUIZ = 10;
export const QUESTION_TIME = 30;
export const LOCAL_USED_KEY = 'adtech_used_questions_v1';
