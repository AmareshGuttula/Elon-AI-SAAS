"use client";

export default function Background3D() {
    return (
        <div className="fixed inset-0 z-[-1] h-full w-full overflow-hidden bg-black">
            <video
                autoPlay
                loop
                muted
                playsInline
                className="absolute inset-0 h-full w-full object-cover opacity-80"
                poster="/backgrounds/stars-poster.jpg" // Optional fallback if user has one
            >
                <source src="/backgrounds/stars.mp4" type="video/mp4" />
                Your browser does not support the video tag.
            </video>
            <div className="absolute inset-0 bg-black/40 backdrop-blur-[1px]" />
        </div>
    );
}
