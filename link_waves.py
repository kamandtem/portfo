from pathlib import Path
import re

p = Path("src/app/page.tsx")
c = p.read_text(encoding="utf-8")

if "OrganicWave" not in c:
    c = c.replace(
        'import React, { useState } from "react";',
        'import React, { useState } from "react";\nimport OrganicWave from "@/components/OrganicWave";',
        1,
    )

c = re.sub(
    r'<svg\s+viewBox="0 0 1440 90"[\s\S]*?</svg>',
    '<OrganicWave solidColor="#ffffff" position="bottom" variant="hero" className="h-32 sm:h-48 z-10" />',
    c,
    count=1,
)
c = re.sub(
    r'<svg\s+viewBox="0 0 1440 80"[^>]*top-0[\s\S]*?</svg>',
    '<OrganicWave solidColor="#ffffff" position="top" variant="navy-top" className="h-24 sm:h-36 z-10" />',
    c,
    count=1,
)
c = re.sub(
    r'<svg\s+viewBox="0 0 1440 80"[^>]*bottom-0[\s\S]*?</svg>',
    '<OrganicWave solidColor="#ffffff" position="bottom" variant="navy-bottom" className="h-24 sm:h-36 z-10" />',
    c,
    count=1,
)
c = re.sub(
    r'<svg\s+viewBox="0 0 1440 70"[^>]*top-0[\s\S]*?</svg>',
    '<OrganicWave solidColor="#ffffff" position="top" variant="team-top" className="h-24 sm:h-32 z-10" />',
    c,
    count=1,
)

p.write_text(c, encoding="utf-8")
print("Done! OrganicWave linked in src/app/page.tsx")