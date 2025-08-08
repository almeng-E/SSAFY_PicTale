export interface UserRecord {
  id: string;
  userId: string;
  date: string;
  username: string;
  reportReason: string;
  reportOpinion: string;
  selected?: boolean;
}

export interface UserManagementProps {
  users?: UserRecord[];
  onDeleteSelected?: (selectedIds: string[]) => void;
  onSelectUser?: (userId: string, selected: boolean) => void;
  onSelectAll?: (selected: boolean) => void;
}