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

    return (
        <p onMouseOver={replayOn ? replay : undefined} onFocus={replayOn ? replay : undefined} className={`scramble body ${className}`}>
            <span ref={scrambleRef} />
        </p>
    );
}

export default ScrambleText;
