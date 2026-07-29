import { Subject } from "../types";

export const MOCK_SUBJECTS: Subject[] = [
    {
        id: "1",
        code: "CS101",
        name: "Introduction to Computer Science",
        department: "CS",
        description: "Covers fundamental programming concepts, algorithms, and problem-solving using a high-level language.",
        createdAt: "2026-01-12T09:00:00.000Z",
    },
    {
        id: "2",
        code: "MATH201",
        name: "Linear Algebra",
        department: "Math",
        description: "Introduces vector spaces, matrices, linear transformations, and eigenvalues with applications.",
        createdAt: "2026-01-14T09:00:00.000Z",
    },
    {
        id: "3",
        code: "ENG150",
        name: "Academic Writing",
        department: "English",
        description: "Develops skills in composing clear, well-structured essays and research papers.",
        createdAt: "2026-01-15T09:00:00.000Z",
    },
];
