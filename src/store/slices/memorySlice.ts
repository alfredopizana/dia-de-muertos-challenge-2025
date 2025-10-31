import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { FamilyTree, MemoryNode, Memory } from '../../types'

interface MemoryState {
  familyTree: FamilyTree;
  selectedNode: MemoryNode | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: MemoryState = {
  familyTree: {
    rootNodes: [],
    relationships: [],
  },
  selectedNode: null,
  isLoading: false,
  error: null,
}

const memorySlice = createSlice({
  name: 'memory',
  initialState,
  reducers: {
    setFamilyTree: (state, action: PayloadAction<FamilyTree>) => {
      state.familyTree = action.payload;
    },
    addMemoryNode: (state, action: PayloadAction<MemoryNode>) => {
      state.familyTree.rootNodes.push(action.payload);
    },
    updateMemoryNode: (state, action: PayloadAction<MemoryNode>) => {
      const index = state.familyTree.rootNodes.findIndex(
        node => node.id === action.payload.id
      );
      if (index !== -1) {
        state.familyTree.rootNodes[index] = action.payload;
      }
    },
    removeMemoryNode: (state, action: PayloadAction<string>) => {
      state.familyTree.rootNodes = state.familyTree.rootNodes.filter(
        node => node.id !== action.payload
      );
    },
    addMemory: (state, action: PayloadAction<{ nodeId: string; memory: Memory }>) => {
      const node = state.familyTree.rootNodes.find(
        node => node.id === action.payload.nodeId
      );
      if (node) {
        node.memories.push(action.payload.memory);
      }
    },
    setSelectedNode: (state, action: PayloadAction<MemoryNode | null>) => {
      state.selectedNode = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    setState: (_state, action: PayloadAction<MemoryState>) => {
      return action.payload;
    },
  },
})

export const {
  setFamilyTree,
  addMemoryNode,
  updateMemoryNode,
  removeMemoryNode,
  addMemory,
  setSelectedNode,
  setLoading,
  setError,
  setState,
} = memorySlice.actions

export default memorySlice.reducer