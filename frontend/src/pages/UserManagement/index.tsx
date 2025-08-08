// src/pages/UserManagement/index.tsx
import React, { useState } from 'react'
import type { ChangeEvent } from 'react';
import './UserManagement.css'
import Button from '../../components/atoms/UserManagement/Button'
// import { UserRecord } from '../../types/UserManagement'

import * as UserTypes from '../../types/UserManagement';
type UserRecord = UserTypes.UserRecord;

///데이터 불러오기 수정 예정
const UserManagement: React.FC = () => {
  const [users, setUsers] = useState<UserRecord[]>([
    { id: '1', userId: '#AHGA68', date: '23/09/2022', username: 'Jacob Marcus', reportReason: '$100', reportOpinion: 'text', selected: false },
    { id: '2', userId: '#AHGA68', date: '23/09/2022', username: 'Jacob Marcus', reportReason: '$100', reportOpinion: 'text', selected: false },
    { id: '3', userId: '#AHGA68', date: '23/09/2022', username: 'Jacob Marcus', reportReason: '$100', reportOpinion: 'text', selected: false },
    { id: '4', userId: '#AHGA68', date: '23/09/2022', username: 'Jacob Marcus', reportReason: '$100', reportOpinion: 'text', selected: false },
    { id: '5', userId: '#AHGA68', date: '23/09/2022', username: 'Jacob Marcus', reportReason: '$100', reportOpinion: 'text', selected: false },
    { id: '6', userId: '#AHGA68', date: '23/09/2022', username: 'Jacob Marcus', reportReason: '$100', reportOpinion: 'text', selected: false },
    { id: '7', userId: '#AHGA68', date: '23/09/2022', username: 'Jacob Marcus', reportReason: '$100', reportOpinion: 'text', selected: false },
    { id: '8', userId: '#AHGA68', date: '23/09/2022', username: 'Jacob Marcus', reportReason: '$100', reportOpinion: 'text', selected: false },
  ])

  const [selectAll, setSelectAll] = useState<boolean>(false)

  const handleSelectAll = (e: ChangeEvent<HTMLInputElement>) => {
    const checked = e.target.checked
    setSelectAll(checked)
    setUsers(users.map(u => ({ ...u, selected: checked })))
  }

  const handleSelectUser = (id: string, checked: boolean) => {
    const updated = users.map(u => u.id === id ? { ...u, selected: checked } : u)
    setUsers(updated)

    const all = updated.every(u => u.selected)
    setSelectAll(all)
  }

  const handleDeleteSelected = () => {
    setUsers(users.filter(u => !u.selected))
    setSelectAll(false)
  }

  const selectedCount = users.filter(u => u.selected).length

  return (
    <div className="um-container">
      {/* 사이드바 */}
      <aside className="um-sidebar">
        <h1 className="um-logo">PicTale</h1>
        <div className="um-sidebar-divider" />
      </aside>

      {/* 메인 콘텐츠 */}
      <main className="um-content">
        <header className="um-header">
          <h2 className="um-title">신고관리 페이지</h2>
          <Button
            variant="delete"
            size="medium"
            onClick={handleDeleteSelected}
            disabled={selectedCount === 0}
            className="um-btn-delete"
          >
            삭제
          </Button>
        </header>

        <div className="um-table-wrapper">
          <table className="um-table">
            <thead>
              <tr>
                <th><input type="checkbox" checked={selectAll} onChange={handleSelectAll} /></th>
                <th>User ID</th>
                <th>Date</th>
                <th>Username</th>
                <th>신고사유</th>
                <th>신고의견</th>
              </tr>
            </thead>
            <tbody>
              {users.map(user => (
                <tr key={user.id}>
                  <td>
                    <input
                      type="checkbox"
                      checked={user.selected}
                      onChange={e => handleSelectUser(user.id, e.target.checked)}
                    />
                  </td>
                  <td>{user.userId}</td>
                  <td>{user.date}</td>
                  <td>{user.username}</td>
                  <td>{user.reportReason}</td>
                  <td>{user.reportOpinion}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  )
}

export default UserManagement
