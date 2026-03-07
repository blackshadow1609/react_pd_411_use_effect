function User({ user, isSelected, onSelect }) {
    const { id, first_name, last_name, email, avatar } = user;
    
    return (
        <li className={`user-item ${isSelected ? 'selected' : ''}`}>
            <input 
                type='checkbox' 
                checked={isSelected}
                onChange={onSelect}
                className='user-checkbox'
            />
            <img 
                src={avatar} 
                alt={`${first_name} ${last_name}`} 
                className='user-avatar'
                onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/50';
                }}
            />
            <div className='user-info'>
                <h3>{first_name} {last_name}</h3>
                <p>{email}</p>
            </div>
            <button 
                className='view-profile-btn'
                onClick={() => window.open(`/user/${id}`, '_blank')}
            >
                Профиль
            </button>
        </li>
    )
}
export default User;