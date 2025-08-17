export type UserRecord = {
  id: string;
  taleId: string;
  userEmail: string;
  reportText: string;
  selected: boolean;
};

export interface UserManagementProps {
  users?: UserRecord[];
  onDeleteSelected?: (selectedIds: string[]) => void;
  onSelectUser?: (userId: string, selected: boolean) => void;
  onSelectAll?: (selected: boolean) => void;
}