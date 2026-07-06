import { BorderBeam, Card } from 'antd'
import React from 'react'
import Todo from './Todo'
import CustomResult from '../ui/CustomResult'

const TodoList = ({ todos, setTodos }) => {

    return (
        <BorderBeam color={[
            { color: '#2f54eb', percent: 0 },
            { color: '#722ed1', percent: 44 },
            { color: '#ff85c0', percent: 100 },
        ]}>
            <Card title='Todos' variant='borderless' style={{ width: 700 }}>
                {todos.length ? todos.map((item, index) => { return <Todo key={index} todos={todos} setTodos={setTodos} todo={item} /> }) : <CustomResult />}
            </Card>
        </BorderBeam>
    )
}

export default TodoList
