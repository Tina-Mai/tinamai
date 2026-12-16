'use client';
import { useScramble } from 'use-scramble';

function ScrambleText({
    text,
    settings = {},
    className = '',

    replayOn = true,
}: {
    text: string;
    settings?: {
        speed?: number;
        tick?: number;
        step?: number;
        overflow?: boolean;
        scramble?: number;
        chance?: number;
        overdrive?: boolean;
    };
    className?: string;
    replayOn?: boolean;
}) {
    const { speed = 0.8, tick = 1, step = 2.3, scramble = 10, chance = 0.8, overdrive = false } = settings;

    const scrambleSettings = {
        text,
        speed,
        tick,
        step,
        scramble,
        chance,
        overdrive,
    };

    const { ref: scrambleRef, replay } = useScramble(scrambleSettings);

    // Safari drops a click if the text node under mousedown gets replaced, so only the <p> is hit-tested
    return (
        <p onMouseOver={replayOn ? replay : undefined} onFocus={replayOn ? replay : undefined} className={`body ${className}`}>
            <span ref={scrambleRef} className="pointer-events-none" />
        </p>
    );
}

export default ScrambleText;
