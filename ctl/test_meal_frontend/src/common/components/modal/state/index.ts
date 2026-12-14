import { atom } from 'jotai';
import { createInitialModalState } from '../modalUtils';

/** @deprecated createInitialModalState(depth) 사용 */
export const initialModalState = createInitialModalState(1);

export const modal_state_atom1 = atom(createInitialModalState(1));
export const modal_state_atom2 = atom(createInitialModalState(2));
export const modal_state_atom3 = atom(createInitialModalState(3));
export const modal_state_atom4 = atom(createInitialModalState(4));
export const modal_state_atom5 = atom(createInitialModalState(5));
export const modal_state_atom6 = atom(createInitialModalState(6));
export const modal_state_atom7 = atom(createInitialModalState(7));
export const modal_state_atom8 = atom(createInitialModalState(8));
export const modal_state_atom9 = atom(createInitialModalState(9));
export const modal_state_atom10 = atom(createInitialModalState(10));
