#!/usr/bin/env python3
"""
Icon Generator for Insta Reels Scroller
Creates all required icon sizes with a film reel design
Requires: Pillow (PIL)
Install: pip install Pillow
"""

try:
    from PIL import Image, ImageDraw
    import os
except ImportError:
    print("❌ Error: Pillow library not found")
    print("📦 Install it with: pip install Pillow")
    print("   Or: python -m pip install Pillow")
    exit(1)

def create_gradient(size):
    """Create purple gradient background"""
    img = Image.new('RGB', (size, size))
    draw = ImageDraw.Draw(img)
    
    # Purple gradient colors
    color_start = (102, 126, 234)  # #667eea
    color_end = (118, 75, 162)     # #764ba2
    
    # Draw gradient
    for y in range(size):
        ratio = y / size
        r = int(color_start[0] + (color_end[0] - color_start[0]) * ratio)
        g = int(color_start[1] + (color_end[1] - color_start[1]) * ratio)
        b = int(color_start[2] + (color_end[2] - color_start[2]) * ratio)
        draw.line([(0, y), (size, y)], fill=(r, g, b))
    
    return img, draw

def draw_film_icon(draw, size):
    """Draw film reel icon"""
    center_x, center_y = size // 2, size // 2
    
    if size >= 48:
        # Detailed icon for larger sizes
        strip_width = int(size * 0.6)
        strip_height = int(size * 0.7)
        strip_x = center_x - strip_width // 2
        strip_y = center_y - strip_height // 2
        
        # Main film strip
        draw.rectangle(
            [strip_x, strip_y, strip_x + strip_width, strip_y + strip_height],
            fill='white'
        )
        
        # Film holes
        hole_size = int(size * 0.08)
        hole_margin = int(size * 0.08)
        purple = (102, 126, 234)
        
        for i in range(4):
            hole_y = strip_y + hole_margin + int(i * strip_height / 3.5)
            # Left holes
            draw.rectangle(
                [strip_x + hole_margin // 2, hole_y, 
                 strip_x + hole_margin // 2 + hole_size, hole_y + hole_size],
                fill=purple
            )
            # Right holes
            draw.rectangle(
                [strip_x + strip_width - hole_margin // 2 - hole_size, hole_y,
                 strip_x + strip_width - hole_margin // 2, hole_y + hole_size],
                fill=purple
            )
        
        # Center frame
        frame_x = strip_x + int(strip_width * 0.25)
        frame_y = strip_y + int(strip_height * 0.3)
        frame_width = int(strip_width * 0.5)
        frame_height = int(strip_height * 0.4)
        draw.rectangle(
            [frame_x, frame_y, frame_x + frame_width, frame_y + frame_height],
            fill=purple
        )
        
        # Play arrow
        arrow_size = int(size * 0.15)
        arrow_points = [
            (center_x - int(arrow_size * 0.3), center_y - int(arrow_size * 0.5)),
            (center_x - int(arrow_size * 0.3), center_y + int(arrow_size * 0.5)),
            (center_x + int(arrow_size * 0.5), center_y)
        ]
        draw.polygon(arrow_points, fill='white')
    else:
        # Simplified icon for smaller sizes
        icon_size = int(size * 0.6)
        x = center_x - icon_size // 2
        y = center_y - icon_size // 2
        
        # Simple film strip
        draw.rectangle([x, y, x + icon_size, y + icon_size], fill='white')
        
        # Center hole
        hole_size = int(icon_size * 0.4)
        hole_x = center_x - hole_size // 2
        hole_y = center_y - hole_size // 2
        draw.rectangle(
            [hole_x, hole_y, hole_x + hole_size, hole_y + hole_size],
            fill=(102, 126, 234)
        )
        
        # Arrow
        arrow_size = int(hole_size * 0.6)
        arrow_points = [
            (center_x - int(arrow_size * 0.3), center_y - int(arrow_size * 0.4)),
            (center_x - int(arrow_size * 0.3), center_y + int(arrow_size * 0.4)),
            (center_x + int(arrow_size * 0.3), center_y)
        ]
        draw.polygon(arrow_points, fill='white')

def generate_icon(size, filename):
    """Generate a single icon"""
    print(f"📐 Creating {filename} ({size}×{size})...")
    
    # Create gradient background
    img, draw = create_gradient(size)
    
    # Draw film icon
    draw_film_icon(draw, size)
    
    # Save icon
    img.save(filename, 'PNG', optimize=True)
    print(f"✅ Saved {filename}")

def main():
    """Generate all icon sizes"""
    print("🎬 Insta Reels Scroller - Icon Generator")
    print("=" * 50)
    
    # Get script directory
    script_dir = os.path.dirname(os.path.abspath(__file__))
    
    # Icon sizes to generate
    sizes = [16, 32, 48, 128]
    
    print(f"\n📁 Output directory: {script_dir}\n")
    
    # Generate each icon
    for size in sizes:
        filename = os.path.join(script_dir, f'icon{size}.png')
        generate_icon(size, filename)
    
    print("\n" + "=" * 50)
    print("🎉 All icons generated successfully!")
    print("\nGenerated files:")
    for size in sizes:
        print(f"  ✓ icon{size}.png")
    print("\n💡 Tip: Load extension in Chrome to test icons")

if __name__ == '__main__':
    main()

