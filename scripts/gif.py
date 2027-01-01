"""Record what moves in the header of a card into screenshots/<name>.gif (needs ffmpeg).

The animations are paused and stepped frame by frame, so a GIF lasts exactly its period whatever the machine's speed.
"""

import shutil
import subprocess
import tempfile
from pathlib import Path

FPS = 15
PALETTE = "split[a][b];[a]palettegen=max_colors=128[p];[b][p]paletteuse=dither=bayer:bayer_scale=4"
STEP = """([tag, at, period]) => {
  for (const anim of document.querySelector(tag).shadowRoot.getAnimations()) {
    anim.pause();
    // A loop is caught in full swing, past its delay; what plays once starts with the GIF.
    anim.currentTime = anim.effect.getTiming().iterations === Infinity ? 2 * period + at : at;
  }
}"""


def ffmpeg(*args):
    """Run ffmpeg, and give back what it writes."""
    return subprocess.run(["ffmpeg", "-loglevel", "error", *args], check=True, capture_output=True, text=True).stdout


def frames(file):
    """The checksums of the pictures of a GIF."""
    return ffmpeg("-i", str(file), "-pix_fmt", "rgba", "-f", "framemd5", "-")


def record_gif(page, tag, name, period):
    """Record a period, in milliseconds, of the header of the card on the page."""
    out = Path("screenshots") / f"{name}.gif"
    clip = page.locator(f"{tag} header").bounding_box()
    with tempfile.TemporaryDirectory() as folder:
        for i in range(round(period * FPS / 1000)):
            page.evaluate(STEP, [tag, i * 1000 / FPS, period])
            page.screenshot(path=f"{folder}/f{i:03}.png", clip=clip, animations="allow")
        gif = Path(folder) / "out.gif"
        exact = ("-fflags", "+bitexact", "-flags", "+bitexact", "-loop", "0")
        ffmpeg("-y", "-framerate", str(FPS), "-i", f"{folder}/f%03d.png", "-vf", PALETTE, *exact, str(gif))
        if not out.exists() or frames(out) != frames(gif):
            shutil.copyfile(gif, out)
