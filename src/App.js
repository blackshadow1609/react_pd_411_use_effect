import logo from './logo.svg';
import './App.css';
import { Counter } from './components/Counter';
import { Text } from './components/Text';
import Users from './components/Users';
import { useState, useEffect } from 'react';


const MOCK_USERS = [
  {
    id: 1,
    first_name: 'Иван',
    last_name: 'Петров',
    email: 'ivan.petrov@example.ru',
    avatar: 'https://reqres.in/img/faces/1-image.jpg'
  },
  {
    id: 2,
    first_name: 'Елена',
    last_name: 'Соколова',
    email: 'elena.sokolova@example.ru',
    avatar: 'https://reqres.in/img/faces/2-image.jpg'
  },
  {
    id: 3,
    first_name: 'Дарья',
    last_name: 'Смирнова',
    email: 'darya.smirnova@example.ru',
    avatar: 'https://reqres.in/img/faces/3-image.jpg'
  },
  {
    id: 4,
    first_name: 'Федор',
    last_name: 'Кузнецов',
    email: 'fedor.kuznetsov@example.ru',
    avatar: 'https://reqres.in/img/faces/4-image.jpg'
  },
  {
    id: 5,
    first_name: 'Михаил',
    last_name: 'Волков',
    email: 'mikhail.volkov@example.ru',
    avatar: 'https://reqres.in/img/faces/5-image.jpg'
  },
  {
    id: 6,
    first_name: 'Олег',
    last_name: 'Морозов',
    email: 'oleg.morozov@example.ru',
    avatar: 'https://reqres.in/img/faces/6-image.jpg'
  },
  {
    id: 7,
    first_name: 'Алексей',
    last_name: 'Новиков',
    email: 'alexey.novikov@example.ru',
    avatar: 'https://reqres.in/img/faces/7-image.jpg'
  },
  {
    id: 8,
    first_name: 'Никита',
    last_name: 'Лебедев',
    email: 'niki.lebedev@example.ru',
    avatar: 'https://reqres.in/img/faces/8-image.jpg'
  },
  {
    id: 9,
    first_name: 'Сергей',
    last_name: 'Козлов',
    email: 'sergey.kozlov@example.ru',
    avatar: 'https://reqres.in/img/faces/9-image.jpg'
  },
  
  {
    id: 11,
    first_name: 'Андрей',
    last_name: 'Федоров',
    email: 'andrey.fedorov@example.ru',
    avatar: 'https://reqres.in/img/faces/11-image.jpg'
  },
  {
    id: 12,
    first_name: 'Марина',
    last_name: 'Иванова',
    email: 'marina.ivanova@example.ru',
    avatar: 'https://reqres.in/img/faces/12-image.jpg'
  }
];

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [useMockData, setUseMockData] = useState(false); // Переключатель для тестовых данных

  useEffect(() => {
    const fetchUsers = async () => {
      setLoading(true);
      setError(null);
      
      try {
        
        if (useMockData) {
          await new Promise(resolve => setTimeout(resolve, 1000));
          setUsers(MOCK_USERS);
          setLoading(false);
          return;
        }

        // Реальный API запрос
        const payload = {
          "project_slug": "<project_slug>",
          "project_id": "<project_id>",
          "source_type": "collection",
          "source_id": "<collection_slug>",
          "event": "record.created",
          "action_type": "webhook",
          "action_config": {
            "url": "https://example.com/webhook"
          }
        };

        const response = await fetch('https://reqres.in/api/users', {
          method: 'POST',
          headers: {
            'x-api-key': 'reqres_24c815bb5f544395b9ac93b44ae6861e',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(payload),
        });
        
        if (!response.ok) {
          throw new Error('Ошибка загрузки данных');
        }
        
        const json = await response.json();
        setUsers(json.data || []);
      } catch (err) {
        setError(err.message);
        // При ошибке загрузки показываем тестовые данные
        console.log('Используем тестовые данные из-за ошибки загрузки');
        setUsers(MOCK_USERS);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, [useMockData]); 

  if (loading) return <div className="loading">Загрузка...</div>;
  if (error) return <div className="error">Ошибка: {error}</div>;

  return (
    <div className='main'>
      {/* Кнопка для переключения тестовых данных */}
      <div style={{ marginBottom: '20px', textAlign: 'center' }}>
        <button 
          onClick={() => setUseMockData(!useMockData)}
          style={{
            padding: '8px 16px',
            backgroundColor: useMockData ? '#28a745' : '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          {useMockData ? 'Используются тестовые данные' : 'Использовать тестовые данные'}
        </button>
      </div>
      
      {/* <Counter /> */}
      {/* <Text/> */}
      <Users users={users} />
    </div>
  );
}

export default App;