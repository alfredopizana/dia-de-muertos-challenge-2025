import { RootState } from '../store/store'
import { DataMigrationService } from './dataMigration'

const STORAGE_KEY = 'dia-de-muertos-app'
const STORAGE_VERSION = '1.0.0'

interface StorageData {
  version: string;
  state: RootState;
  timestamp: number;
}

export class LocalStorageService {
  /**
   * Save the current state to localStorage
   */
  static saveState(state: RootState): void {
    try {
      const storageData: StorageData = {
        version: STORAGE_VERSION,
        state,
        timestamp: Date.now(),
      }
      
      const serializedState = JSON.stringify(storageData, this.dateReplacer)
      localStorage.setItem(STORAGE_KEY, serializedState)
    } catch (error) {
      console.warn('Failed to save state to localStorage:', error)
    }
  }

  /**
   * Load state from localStorage
   */
  static loadState(): any {
    try {
      const serializedState = localStorage.getItem(STORAGE_KEY)
      if (!serializedState) {
        return undefined
      }

      const storageData: StorageData = JSON.parse(serializedState, this.dateReviver)
      
      // Check if we need to migrate data
      if (storageData.version !== STORAGE_VERSION) {
        return this.migrateData(storageData)
      }

      return storageData.state
    } catch (error) {
      console.warn('Failed to load state from localStorage:', error)
      return undefined
    }
  }

  /**
   * Clear all stored data
   */
  static clearState(): void {
    try {
      localStorage.removeItem(STORAGE_KEY)
    } catch (error) {
      console.warn('Failed to clear localStorage:', error)
    }
  }

  /**
   * Check if localStorage is available
   */
  static isAvailable(): boolean {
    try {
      const testKey = '__localStorage_test__'
      localStorage.setItem(testKey, 'test')
      localStorage.removeItem(testKey)
      return true
    } catch {
      return false
    }
  }

  /**
   * Get storage usage information
   */
  static getStorageInfo(): { used: number; available: boolean } {
    const available = this.isAvailable()
    let used = 0

    if (available) {
      try {
        const data = localStorage.getItem(STORAGE_KEY)
        used = data ? new Blob([data]).size : 0
      } catch {
        used = 0
      }
    }

    return { used, available }
  }

  /**
   * Custom JSON replacer to handle Date objects
   */
  private static dateReplacer(_key: string, value: any): any {
    if (value instanceof Date) {
      return { __type: 'Date', value: value.toISOString() }
    }
    return value
  }

  /**
   * Custom JSON reviver to restore Date objects
   */
  private static dateReviver(_key: string, value: any): any {
    if (value && typeof value === 'object' && value.__type === 'Date') {
      return new Date(value.value)
    }
    return value
  }

  /**
   * Migrate data from older versions
   */
  private static migrateData(storageData: StorageData): any {
    console.log(`Migrating data from version ${storageData.version} to ${STORAGE_VERSION}`)
    
    const migrationResult = DataMigrationService.migrate(storageData.state, storageData.version)
    
    if (migrationResult.success) {
      console.log(`Successfully migrated data to version ${migrationResult.version}`)
      return storageData.state
    } else {
      console.warn(`Migration failed:`, migrationResult.errors)
      console.warn(`Starting with fresh state`)
      return undefined
    }
  }
}