// Service layer for the Día de Muertos app
import { Position, Size } from '../types';

// Export enhanced services
export { LocalStorageService } from './localStorage';
export { DataMigrationService } from './dataMigration';

export class ValidationService {
  static validateEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  static validateRequired(value: string): boolean {
    return value.trim().length > 0;
  }

  static validateImageFile(file: File): boolean {
    const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
    const maxSize = 5 * 1024 * 1024; // 5MB
    
    return allowedTypes.includes(file.type) && file.size <= maxSize;
  }

  // Memory system validation
  static validatePersonName(name: string): { isValid: boolean; error?: string } {
    const trimmedName = name.trim();
    if (trimmedName.length === 0) {
      return { isValid: false, error: 'Name is required' };
    }
    if (trimmedName.length > 100) {
      return { isValid: false, error: 'Name must be 100 characters or less' };
    }
    if (!/^[a-zA-ZÀ-ÿ\u00f1\u00d1\s'-]+$/.test(trimmedName)) {
      return { isValid: false, error: 'Name contains invalid characters' };
    }
    return { isValid: true };
  }

  static validateDate(dateString: string): { isValid: boolean; error?: string } {
    if (!dateString) {
      return { isValid: false, error: 'Date is required' };
    }
    
    const date = new Date(dateString);
    if (isNaN(date.getTime())) {
      return { isValid: false, error: 'Invalid date format' };
    }
    
    const currentYear = new Date().getFullYear();
    const year = date.getFullYear();
    
    if (year < 1800 || year > currentYear) {
      return { isValid: false, error: `Year must be between 1800 and ${currentYear}` };
    }
    
    return { isValid: true };
  }

  static validateMemoryTitle(title: string): { isValid: boolean; error?: string } {
    const trimmedTitle = title.trim();
    if (trimmedTitle.length === 0) {
      return { isValid: false, error: 'Memory title is required' };
    }
    if (trimmedTitle.length > 200) {
      return { isValid: false, error: 'Memory title must be 200 characters or less' };
    }
    return { isValid: true };
  }

  static validateMemoryDescription(description: string): { isValid: boolean; error?: string } {
    const trimmedDescription = description.trim();
    if (trimmedDescription.length > 5000) {
      return { isValid: false, error: 'Memory description must be 5000 characters or less' };
    }
    return { isValid: true };
  }

  static validateAltarName(name: string): { isValid: boolean; error?: string } {
    const trimmedName = name.trim();
    if (trimmedName.length === 0) {
      return { isValid: false, error: 'Altar name is required' };
    }
    if (trimmedName.length > 100) {
      return { isValid: false, error: 'Altar name must be 100 characters or less' };
    }
    return { isValid: true };
  }

  static validatePosition(position: Position): { isValid: boolean; error?: string } {
    if (typeof position.x !== 'number' || typeof position.y !== 'number') {
      return { isValid: false, error: 'Position coordinates must be numbers' };
    }
    if (position.x < 0 || position.y < 0) {
      return { isValid: false, error: 'Position coordinates must be non-negative' };
    }
    return { isValid: true };
  }

  static validateSize(size: Size): { isValid: boolean; error?: string } {
    if (typeof size.width !== 'number' || typeof size.height !== 'number') {
      return { isValid: false, error: 'Size dimensions must be numbers' };
    }
    if (size.width <= 0 || size.height <= 0) {
      return { isValid: false, error: 'Size dimensions must be positive' };
    }
    return { isValid: true };
  }
}

export class DataSanitizationService {
  // Sanitize text content to prevent XSS and ensure safe display
  static sanitizeText(text: string): string {
    if (!text) return '';
    
    return text
      .trim()
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#x27;')
      .replace(/\//g, '&#x2F;');
  }

  // Sanitize HTML content while preserving basic formatting
  static sanitizeHtml(html: string): string {
    if (!html) return '';
    
    // Allow only basic formatting tags
    const allowedTags = ['p', 'br', 'strong', 'em', 'u'];
    const tagRegex = /<\/?([a-zA-Z][a-zA-Z0-9]*)\b[^<>]*>/gi;
    
    return html.replace(tagRegex, (match, tagName) => {
      if (allowedTags.includes(tagName.toLowerCase())) {
        return match;
      }
      return '';
    });
  }

  // Sanitize memory content based on type
  static sanitizeMemoryContent(content: string, type: 'photo' | 'video' | 'story'): string {
    if (!content) return '';
    
    switch (type) {
      case 'story':
        return this.sanitizeHtml(content);
      case 'photo':
      case 'video':
        return this.sanitizeText(content);
      default:
        return this.sanitizeText(content);
    }
  }

  // Sanitize file names for safe storage
  static sanitizeFileName(fileName: string): string {
    if (!fileName) return '';
    
    return fileName
      .trim()
      .replace(/[^a-zA-Z0-9.-]/g, '_')
      .replace(/_{2,}/g, '_')
      .substring(0, 255);
  }

  // Sanitize tags array
  static sanitizeTags(tags: string[]): string[] {
    if (!Array.isArray(tags)) return [];
    
    return tags
      .map(tag => this.sanitizeText(tag))
      .filter(tag => tag.length > 0 && tag.length <= 50)
      .slice(0, 10); // Limit to 10 tags
  }
}