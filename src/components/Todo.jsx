import { MoreOutlined } from '@ant-design/icons';
import { Button, Checkbox, Dropdown, Flex, Form, Input, Modal, Popconfirm } from 'antd';
import { useForm } from 'antd/es/form/Form';
import FormItem from 'antd/es/form/FormItem';
import Text from 'antd/es/typography/Text';
import { useState } from 'react';



const Todo = ({ todo, todos, setTodos }) => {
    let index = todos.indexOf(todo)
    const [form] = Form.useForm()
    const [flag, setFlag] = useState(false)

    const deleteTodo = () => {
        todos.splice(index, 1)
        setTodos([...todos])
    }

    let items = [
        {
            label: (<Popconfirm title='Do you want to delete' description="This task will be deleted" onConfirm={deleteTodo}>
                <Button color='red' variant='filled'>Delete</Button>
            </Popconfirm>),
            key: '0'
        },
        {
            label: (<Button onClick={() => {
                form.setFieldValue('formItem', todo)
                setFlag(true)
            }} color='green' variant='filled'>Update</Button>),
            key: '1'
        }
    ]

    const updateTodo = async () => {
        let { formItem } = await form.validateFields()
        todos.splice(index, 1, formItem)
        setTodos([...todos])
        setFlag(false)
    }

    const [check, setCheck] = useState(false)


    return (
        <div className='border border-gray-200 p-3 rounded-xl flex justify-between items-center mb-3'>
            <Flex align='center' gap='small'>
                <Checkbox onChange={(e) => setCheck(e.target.checked)} />
                <Text value={check} keyboard italic style={{ textDecoration: check ? "line-through" : 'none' }}>{todo}</Text>
            </Flex>
            <Dropdown menu={{ items }} trigger={['hover']}>
                <Button><MoreOutlined /></Button>
            </Dropdown>
            <Modal
                title="Update"
                closable={{ 'aria-label': 'Custom Close Button' }}
                open={flag}
                onOk={updateTodo}
                okText="Update"
                onCancel={() => setFlag(false)}
            >
                <Form
                    form={form}
                    onFinish={updateTodo}
                >
                    <FormItem
                        name='formItem'
                        rules={[
                            { required: true, message: "Please write something" },
                            { min: 6, message: "Min 6 character" },
                            { max: 30, message: 'Max 30 character' }
                        ]}
                    >
                        <Input value={todo} />
                    </FormItem>
                </Form>
            </Modal>
        </div>
    )
}

export default Todo
