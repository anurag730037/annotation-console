"use client";

interface Props {
    page: number;
    total: number;
    limit: number;
    onPageChange: (page: number) => void;
}

export default function Pagination({
    page,
    total,
    limit,
    onPageChange,
}: Props) {
    const totalPages = Math.ceil(total / limit);

    return (
        <div className="flex gap-2 mt-6">
            {Array.from({ length: totalPages }, (_, i) => (
                <button
                    key={i}
                    onClick={() => onPageChange(i + 1)}
                    className={`px-3 py-1 border rounded ${page === i + 1 ? "bg-black text-white" : ""
                        }`}
                >
                    {i + 1}
                </button>
            ))}
        </div>
    );
}