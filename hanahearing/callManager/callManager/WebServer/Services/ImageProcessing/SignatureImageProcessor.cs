using Microsoft.Extensions.Logging;
using System.Drawing;
using System.Drawing.Imaging;

namespace callManager.WebServer.Services.ImageProcessing
{
    /// <summary>
    /// Processes signature images for multiple format conversions
    /// </summary>
    public class SignatureImageProcessor
    {
        private readonly ILogger<SignatureImageProcessor>? _logger;

        public SignatureImageProcessor(ILogger<SignatureImageProcessor>? logger = null)
        {
            _logger = logger;
        }

        /// <summary>
        /// Convert BMP to PNG with transparent background
        /// </summary>
        public async Task<byte[]?> ConvertToTransparentPngAsync(byte[] bmpData)
        {
            try
            {
                return await Task.Run(() =>
                {
                    using var msInput = new MemoryStream(bmpData);
                    using var bitmap = new Bitmap(msInput);

                    // Detect background color (usually the most common color in corners)
                    Color backgroundColor = DetectBackgroundColor(bitmap);

                    // Create new bitmap with alpha channel
                    var transparentBitmap = new Bitmap(bitmap.Width, bitmap.Height, PixelFormat.Format32bppArgb);

                    // Set DPI to match source
                    transparentBitmap.SetResolution(bitmap.HorizontalResolution, bitmap.VerticalResolution);

                    // Process each pixel
                    for (int x = 0; x < bitmap.Width; x++)
                    {
                        for (int y = 0; y < bitmap.Height; y++)
                        {
                            Color pixel = bitmap.GetPixel(x, y);

                            // Make background pixels transparent
                            if (IsBackgroundColor(pixel, backgroundColor))
                            {
                                transparentBitmap.SetPixel(x, y, Color.Transparent);
                            }
                            else
                            {
                                // Keep signature pixels with full opacity
                                transparentBitmap.SetPixel(x, y, pixel);
                            }
                        }
                    }

                    // Save as PNG
                    using var msOutput = new MemoryStream();
                    transparentBitmap.Save(msOutput, ImageFormat.Png);
                    return msOutput.ToArray();
                });
            }
            catch (Exception ex)
            {
                _logger?.LogError(ex, "Error converting BMP to transparent PNG");
                return null;
            }
        }

        /// <summary>
        /// Convert BMP to PNG with optimized transparency processing
        /// </summary>
        public byte[]? ConvertToTransparentPngOptimized(byte[] bmpData)
        {
            try
            {
                using var msInput = new MemoryStream(bmpData);
                using var sourceBitmap = new Bitmap(msInput);

                // Detect background color
                Color backgroundColor = DetectBackgroundColor(sourceBitmap);

                // Use unsafe code for better performance with large images
                var targetBitmap = new Bitmap(sourceBitmap.Width, sourceBitmap.Height, PixelFormat.Format32bppArgb);
                targetBitmap.SetResolution(sourceBitmap.HorizontalResolution, sourceBitmap.VerticalResolution);

                var sourceRect = new Rectangle(0, 0, sourceBitmap.Width, sourceBitmap.Height);
                var targetRect = new Rectangle(0, 0, targetBitmap.Width, targetBitmap.Height);

                var sourceData = sourceBitmap.LockBits(sourceRect, ImageLockMode.ReadOnly, PixelFormat.Format24bppRgb);
                var targetData = targetBitmap.LockBits(targetRect, ImageLockMode.WriteOnly, PixelFormat.Format32bppArgb);

                unsafe
                {
                    byte* sourcePtr = (byte*)sourceData.Scan0;
                    byte* targetPtr = (byte*)targetData.Scan0;

                    int sourcePadding = sourceData.Stride - (sourceBitmap.Width * 3);
                    int targetPadding = targetData.Stride - (targetBitmap.Width * 4);

                    for (int y = 0; y < sourceBitmap.Height; y++)
                    {
                        for (int x = 0; x < sourceBitmap.Width; x++)
                        {
                            byte b = sourcePtr[0];
                            byte g = sourcePtr[1];
                            byte r = sourcePtr[2];

                            // Check if pixel is background color
                            bool isBackground = IsBackgroundColorFast(r, g, b, backgroundColor);

                            // BGRA format
                            targetPtr[0] = b;
                            targetPtr[1] = g;
                            targetPtr[2] = r;
                            targetPtr[3] = isBackground ? (byte)0 : (byte)255; // Alpha channel

                            sourcePtr += 3;
                            targetPtr += 4;
                        }

                        sourcePtr += sourcePadding;
                        targetPtr += targetPadding;
                    }
                }

                sourceBitmap.UnlockBits(sourceData);
                targetBitmap.UnlockBits(targetData);

                // Save as PNG
                using var msOutput = new MemoryStream();
                targetBitmap.Save(msOutput, ImageFormat.Png);
                targetBitmap.Dispose();

                return msOutput.ToArray();
            }
            catch (Exception ex)
            {
                _logger?.LogError(ex, "Error in optimized BMP to PNG conversion");
                return null;
            }
        }

        /// <summary>
        /// Convert signature hex data to SVG vector format
        /// </summary>
        public string? ConvertToSvg(string hexData)
        {
            try
            {
                if (string.IsNullOrEmpty(hexData) || hexData.Length < 4)
                {
                    return null;
                }

                // Parse signature points from hex data
                var points = ParseSignaturePoints(hexData);
                if (points == null || points.Count == 0)
                {
                    return null;
                }

                // Build SVG path
                var svgPath = BuildSvgPath(points);
                
                // Create SVG document
                var svg = $@"<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 150'>
  <path d='{svgPath}' stroke='black' stroke-width='2' fill='none' stroke-linecap='round' stroke-linejoin='round'/>
</svg>";

                return svg;
            }
            catch (Exception ex)
            {
                _logger?.LogError(ex, "Error converting to SVG");
                return null;
            }
        }

        #region Helper Methods

        /// <summary>
        /// Detect the background color of the image
        /// </summary>
        private Color DetectBackgroundColor(Bitmap bitmap)
        {
            // Sample corners and edges to determine background color
            var colorCounts = new Dictionary<Color, int>();

            // Sample corner pixels
            AddColorSample(bitmap, 0, 0, colorCounts);
            AddColorSample(bitmap, bitmap.Width - 1, 0, colorCounts);
            AddColorSample(bitmap, 0, bitmap.Height - 1, colorCounts);
            AddColorSample(bitmap, bitmap.Width - 1, bitmap.Height - 1, colorCounts);

            // Sample edge pixels
            for (int i = 0; i < 10; i++)
            {
                int x = (bitmap.Width * i) / 10;
                int y = (bitmap.Height * i) / 10;

                AddColorSample(bitmap, x, 0, colorCounts);
                AddColorSample(bitmap, 0, y, colorCounts);
                AddColorSample(bitmap, x, bitmap.Height - 1, colorCounts);
                AddColorSample(bitmap, bitmap.Width - 1, y, colorCounts);
            }

            // Find most common color
            if (colorCounts.Count == 0)
            {
                return Color.White; // Default to white background
            }

            return colorCounts.OrderByDescending(kvp => kvp.Value).First().Key;
        }

        /// <summary>
        /// Add color sample to counts dictionary
        /// </summary>
        private void AddColorSample(Bitmap bitmap, int x, int y, Dictionary<Color, int> colorCounts)
        {
            if (x >= 0 && x < bitmap.Width && y >= 0 && y < bitmap.Height)
            {
                Color color = bitmap.GetPixel(x, y);
                if (colorCounts.ContainsKey(color))
                {
                    colorCounts[color]++;
                }
                else
                {
                    colorCounts[color] = 1;
                }
            }
        }

        /// <summary>
        /// Check if a pixel is the background color (with tolerance)
        /// </summary>
        private bool IsBackgroundColor(Color pixel, Color backgroundColor, int tolerance = 10)
        {
            return Math.Abs(pixel.R - backgroundColor.R) <= tolerance &&
                   Math.Abs(pixel.G - backgroundColor.G) <= tolerance &&
                   Math.Abs(pixel.B - backgroundColor.B) <= tolerance;
        }

        /// <summary>
        /// Fast background color check for unsafe code
        /// </summary>
        private bool IsBackgroundColorFast(byte r, byte g, byte b, Color backgroundColor, int tolerance = 10)
        {
            return Math.Abs(r - backgroundColor.R) <= tolerance &&
                   Math.Abs(g - backgroundColor.G) <= tolerance &&
                   Math.Abs(b - backgroundColor.B) <= tolerance;
        }

        /// <summary>
        /// Parse signature points from hex data
        /// </summary>
        private List<Point>? ParseSignaturePoints(string hexData)
        {
            try
            {
                var points = new List<Point>();
                
                // Skip the length header (first 4 bytes)
                if (hexData.Length <= 4)
                {
                    return points;
                }

                string signatureData = hexData.Substring(4);

                // Parse coordinate pairs (this is simplified - actual format may differ)
                for (int i = 0; i < signatureData.Length - 3; i += 4)
                {
                    if (i + 3 < signatureData.Length)
                    {
                        // Parse x,y coordinates from hex
                        string xHex = signatureData.Substring(i, 2);
                        string yHex = signatureData.Substring(i + 2, 2);

                        if (int.TryParse(xHex, System.Globalization.NumberStyles.HexNumber, null, out int x) &&
                            int.TryParse(yHex, System.Globalization.NumberStyles.HexNumber, null, out int y))
                        {
                            points.Add(new Point(x, y));
                        }
                    }
                }

                return points;
            }
            catch
            {
                return null;
            }
        }

        /// <summary>
        /// Build SVG path from points
        /// </summary>
        private string BuildSvgPath(List<Point> points)
        {
            if (points.Count == 0)
            {
                return string.Empty;
            }

            var pathBuilder = new System.Text.StringBuilder();
            
            // Move to first point
            pathBuilder.Append($"M{points[0].X},{points[0].Y}");

            // Line to subsequent points
            for (int i = 1; i < points.Count; i++)
            {
                // Check for pen lift (significant distance)
                var distance = Math.Sqrt(Math.Pow(points[i].X - points[i - 1].X, 2) + 
                                        Math.Pow(points[i].Y - points[i - 1].Y, 2));

                if (distance > 20) // Threshold for pen lift
                {
                    pathBuilder.Append($" M{points[i].X},{points[i].Y}");
                }
                else
                {
                    pathBuilder.Append($" L{points[i].X},{points[i].Y}");
                }
            }

            return pathBuilder.ToString();
        }

        #endregion
    }
}