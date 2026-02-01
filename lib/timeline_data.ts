export interface MemoryNode {
    date: string;
    title: string;
    description: string;
    image?: string; // Placeholder or path
    color?: string; // "twd-red" | "cat-pink" | "white"
}

export const TIMELINE_DATA: MemoryNode[] = [
    {
        date: "May 3, 2025",
        title: "The First Signal",
        description: "The day the frequencies aligned. A simple message that started the survival alliance.",
        color: "white"
    },
    {
        date: "June 2025",
        title: "Mission: Internship",
        description: "Deployment to Egypt. The first test of long-range comms. Caffeine consumption increased by 200%.",
        color: "cat-pink"
    },
    {
        date: "September 11, 2025",
        title: "The Marriott Rooftop",
        description: "Official Alliance formed. High ground secured. The view was okay, but I was looking at you.",
        color: "twd-red"
    },
    {
        date: "December 2025",
        title: "Winter Survival",
        description: "Enduring the cold. Keeping the fire alive through digital warmth.",
        color: "white"
    },
    {
        date: "February 14, 2026",
        title: "The Proposal",
        description: "Current Objective: Secure the future.",
        color: "twd-red"
    }
];
