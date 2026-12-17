"""pH4 photo look: "Film & Teal" at 60 % strength over a lightly corrected natural image.

Standalone (needs only numpy and Pillow). Usage:
    python3 photo_look.py input.jpg output.jpg [--width 1800] [--strength 0.6]
Crops nothing: crop first, then apply the look.
"""
import argparse

import numpy as np
from PIL import Image

LUMA_WEIGHTS = np.array([0.2126, 0.7152, 0.0722], dtype=np.float32)


def luminance(rgb):
    return rgb @ LUMA_WEIGHTS


def saturate(rgb, amount):
    luma = luminance(rgb)[..., None]
    return luma + (rgb - luma) * amount


def contrast(rgb, amount):
    return np.clip(0.5 + (rgb - 0.5) * amount, 0, 1)


def natural(rgb):
    """Half-strength grey-world white balance, slight gamma and contrast."""
    channel_means = rgb.reshape(-1, 3).mean(0)
    balanced = rgb * (1 + 0.5 * (channel_means.mean() / channel_means - 1))
    return contrast(np.clip(balanced, 0, 1) ** 1.08, 1.04)


def warm(rgb, red=1.0, blue=1.0):
    return rgb * np.array([red, 1.0, blue], dtype=np.float32)


def split_tone(rgb, shadow_tint, highlight_tint):
    luma = luminance(np.clip(rgb, 0, 1))[..., None]
    return rgb + (1 - luma) ** 2 * np.array(shadow_tint) + luma ** 2 * np.array(highlight_tint)


def add_grain(rgb, amount, seed=4):
    noise = np.random.default_rng(seed).normal(0, amount, rgb.shape[:2])[..., None]
    return rgb + noise


def film_teal_look(rgb, strength=0.6):
    """Blend the graded image over the natural one; strength = share of the graded image."""
    base = natural(rgb)
    graded = warm(base, 1.06, 0.88)
    graded = saturate(graded, 0.86)
    graded = split_tone(graded, [-0.02, 0.006, 0.02], [0.015, 0.0, -0.015])
    graded = add_grain(0.1 + graded * 0.86, 0.02)  # lifted blacks, softer highlights
    return np.clip(base * (1 - strength) + graded * strength, 0, 1)


def main():
    parser = argparse.ArgumentParser(description="Apply the pH4 photo look.")
    parser.add_argument("input")
    parser.add_argument("output")
    parser.add_argument("--width", type=int, default=0, help="resize to this width first (0 = keep)")
    parser.add_argument("--strength", type=float, default=0.6)
    args = parser.parse_args()

    image = Image.open(args.input).convert("RGB")
    if args.width and image.width > args.width:
        height = round(image.height * args.width / image.width)
        image = image.resize((args.width, height), Image.LANCZOS)
    rgb = np.asarray(image).astype(np.float32) / 255
    result = film_teal_look(rgb, args.strength)
    Image.fromarray((result * 255).round().astype(np.uint8)).save(args.output, quality=88)


if __name__ == "__main__":
    main()
