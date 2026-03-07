import './Users.css';
import User from './User.js';
import { useState } from 'react';

function Users({ users }) {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedUsers, setSelectedUsers] = useState([]);
    
    
    const filteredUsers = users.filter(user => 
        `${user.first_name} ${user.last_name}`.toLowerCase()
            .includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase())
    );
    
    const handleSelectUser = (userId) => {
        setSelectedUsers(prev => 
            prev.includes(userId) 
                ? prev.filter(id => id !== userId)
                : [...prev, userId]
        );
    };
    
    const handleSelectAll = () => {
        if (selectedUsers.length === filteredUsers.length && filteredUsers.length > 0) {
            setSelectedUsers([]);
        } else {
            setSelectedUsers(filteredUsers.map(user => user.id));
        }
    };
    
    const handleInvite = () => {
        if (selectedUsers.length > 0) {
            const selectedNames = users
                .filter(user => selectedUsers.includes(user.id))
                .map(user => `${user.first_name} ${user.last_name}`)
                .join(', ');
            
            alert(`Приглашения отправлены ${selectedUsers.length} пользователям:\n${selectedNames}`);
            setSelectedUsers([]);
        }
    };
    
    return (
        <>
            <div className='search'>
                <input 
                    type='search' 
                    placeholder='Найти пользователя по имени или email' 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
                
                <div className='user-controls'>
                    <label className='select-all'>
                        <input 
                            type='checkbox' 
                            checked={selectedUsers.length === filteredUsers.length && filteredUsers.length > 0}
                            onChange={handleSelectAll}
                            disabled={filteredUsers.length === 0}
                        />
                        Выбрать всех {filteredUsers.length > 0 && `(${filteredUsers.length})`}
                    </label>
                    <span className='selected-count'>
                        📋 Выбрано: {selectedUsers.length}
                    </span>
                </div>
                
                {filteredUsers.length === 0 ? (
                    <div className="empty-state">
                        {users.length === 0 ? (
                            <>
                                <div style={{ fontSize: '48px', marginBottom: '16px' }}></div>
                                <h3>Нет пользователей</h3>
                                <p>Загрузите пользователей для отображения списка</p>
                            </>
                        ) : (
                            <>
                                <div style={{ fontSize: '48px', marginBottom: '16px' }}></div>
                                <h3>Ничего не найдено</h3>
                                <p>Попробуйте изменить поисковый запрос</p>
                            </>
                        )}
                    </div>
                ) : (
                    <ul className='users-list'>
                        {filteredUsers.map(user => (
                            <User 
                                key={user.id} 
                                user={user}
                                isSelected={selectedUsers.includes(user.id)}
                                onSelect={() => handleSelectUser(user.id)}
                            />
                        ))}
                    </ul>
                )}
            </div>
            
            <button 
                className='send-invite-btn' 
                onClick={handleInvite}
                disabled={selectedUsers.length === 0}
            >
                Пригласить выбранных ({selectedUsers.length})
            </button>
        </>
    );
}

export default Users;