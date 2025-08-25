import appLogger from "./components/LoggingMiddleware/LoggingMiddleware";
// ...existing code...

class UrlService {
  constructor() {
    this.baseUrl = "http://localhost:3000";
    this.storageKey = "shortened_urls";
  }

  // Simulate API call to shorten URL
  async shortenUrl(longUrl, validityMinutes = 30, customShortcode = "") {
    try {
      appLogger.info("Attempting to shorten URL", {
        longUrl,
        validityMinutes,
        customShortcode,
      });

      // Validate inputs
      if (!this.isValidUrl(longUrl)) {
        throw new Error("Invalid URL format");
      }

      if (validityMinutes && (isNaN(validityMinutes) || validityMinutes <= 0)) {
        throw new Error("Validity must be a positive number");
      }

      if (customShortcode && !this.isValidShortcode(customShortcode)) {
        throw new Error(
          "Shortcode can only contain alphanumeric characters and hyphens"
        );
      }

      // Generate shortcode if not provided
      let shortcode = customShortcode || this.generateShortcode();

      // Check if shortcode already exists
      const existingUrls = this.getStoredUrls();
      if (existingUrls.some((url) => url.shortcode === shortcode)) {
        if (customShortcode) {
          throw new Error("This shortcode is already in use");
        } else {
          // Regenerate if auto-generated shortcode conflicts
          shortcode = this.generateShortcode();
        }
      }

      // Calculate expiry time
      const createdAt = new Date();
      const expiresAt = new Date(createdAt.getTime() + validityMinutes * 60000);

      // Create URL entry
      const urlEntry = {
        id: Date.now().toString(),
        longUrl,
        shortcode,
        createdAt,
        expiresAt,
        clicks: 0,
      };

      // Store the URL
      existingUrls.push(urlEntry);
      localStorage.setItem(this.storageKey, JSON.stringify(existingUrls));

      appLogger.info("URL shortened successfully", { shortcode });

      return {
        success: true,
        data: {
          shortUrl: `${this.baseUrl}/${shortcode}`,
          expiresAt,
        },
      };
    } catch (error) {
      appLogger.error("Failed to shorten URL", {
        error: error.message,
        longUrl,
      });
      return {
        success: false,
        error: error.message,
      };
    }
  }

  // Get all shortened URLs
  getUrls() {
    try {
      const urls = this.getStoredUrls();
      appLogger.info("Retrieved shortened URLs", { count: urls.length });
      return urls;
    } catch (error) {
      appLogger.error("Failed to retrieve URLs", { error: error.message });
      return [];
    }
  }

  // Redirect to original URL
  redirect(shortcode) {
    try {
      appLogger.info("Attempting redirect", { shortcode });

      const urls = this.getStoredUrls();
      const urlEntry = urls.find((url) => url.shortcode === shortcode);

      if (!urlEntry) {
        throw new Error("Short URL not found");
      }

      if (new Date() > new Date(urlEntry.expiresAt)) {
        throw new Error("This short URL has expired");
      }

      // Update click count
      urlEntry.clicks += 1;
      localStorage.setItem(this.storageKey, JSON.stringify(urls));

      appLogger.info("Redirect successful", {
        shortcode,
        longUrl: urlEntry.longUrl,
      });

      return {
        success: true,
        longUrl: urlEntry.longUrl,
      };
    } catch (error) {
      appLogger.error("Redirect failed", { shortcode, error: error.message });
      return {
        success: false,
        error: error.message,
      };
    }
  }

  // Helper methods
  isValidUrl(url) {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  }

  isValidShortcode(shortcode) {
    const regex = /^[a-zA-Z0-9-]{1,20}$/;
    return regex.test(shortcode);
  }

  generateShortcode() {
    const characters =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    let result = "";
    for (let i = 0; i < 6; i++) {
      result += characters.charAt(
        Math.floor(Math.random() * characters.length)
      );
    }
    return result;
  }

  getStoredUrls() {
    try {
      return JSON.parse(localStorage.getItem(this.storageKey) || "[]");
    } catch {
      return [];
    }
  }
}

export default new UrlService();
