// Data migration utilities for handling app updates

export interface MigrationResult {
  success: boolean;
  version: string;
  errors?: string[];
}

/**
 * Data migration utilities for handling app updates
 */
export class DataMigrationService {
  private static readonly CURRENT_VERSION = '1.0.0'

  /**
   * Migrate data from one version to another
   */
  static migrate(data: any, fromVersion: string): MigrationResult {
    const errors: string[] = []
    let migratedData = data

    try {
      // Define migration paths
      const migrations = this.getMigrationPath(fromVersion, this.CURRENT_VERSION)
      
      for (const migration of migrations) {
        migratedData = migration.migrate(migratedData)
      }

      return {
        success: true,
        version: this.CURRENT_VERSION,
      }
    } catch (error) {
      errors.push(`Migration failed: ${error instanceof Error ? error.message : 'Unknown error'}`)
      return {
        success: false,
        version: fromVersion,
        errors,
      }
    }
  }

  /**
   * Validate that data structure matches expected format
   */
  static validateDataStructure(data: any): boolean {
    try {
      // Check if data has the expected root structure
      if (!data || typeof data !== 'object') {
        return false
      }

      // Check for required top-level properties
      const requiredProps = ['altar', 'memory']
      for (const prop of requiredProps) {
        if (!(prop in data)) {
          return false
        }
      }

      // Validate altar structure
      if (!this.validateAltarStructure(data.altar)) {
        return false
      }

      // Validate memory structure
      if (!this.validateMemoryStructure(data.memory)) {
        return false
      }

      return true
    } catch {
      return false
    }
  }

  /**
   * Get the migration path between two versions
   */
  private static getMigrationPath(_fromVersion: string, _toVersion: string): Migration[] {
    // For now, return empty array since we only have one version
    // In the future, add specific migration steps here
    return []
  }

  /**
   * Validate altar state structure
   */
  private static validateAltarStructure(altarState: any): boolean {
    if (!altarState || typeof altarState !== 'object') {
      return false
    }

    const requiredProps = ['currentAltar', 'savedAltars', 'isLoading', 'error']
    return requiredProps.every(prop => prop in altarState)
  }

  /**
   * Validate memory state structure
   */
  private static validateMemoryStructure(memoryState: any): boolean {
    if (!memoryState || typeof memoryState !== 'object') {
      return false
    }

    const requiredProps = ['familyTree', 'selectedNode', 'isLoading', 'error']
    return requiredProps.every(prop => prop in memoryState)
  }
}

/**
 * Interface for individual migration steps
 */
interface Migration {
  fromVersion: string;
  toVersion: string;
  migrate: (data: any) => any;
}

// Example migration (for future use)
// const migration_1_0_0_to_1_1_0: Migration = {
//   fromVersion: '1.0.0',
//   toVersion: '1.1.0',
//   migrate: (data: any) => {
//     // Add migration logic here
//     return data
//   }
// }