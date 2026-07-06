import { Button, Flex, Form, Input, Popconfirm } from 'antd';
import FormItem from 'antd/es/form/FormItem';
import { FaPlus } from "react-icons/fa";
import { MdDelete } from "react-icons/md";

const TodoInputs = ({ setInputValue, inputValue, todos, setTodos }) => {
    const [form] = Form.useForm()

    const addTodo = () => {
        setTodos([...todos, inputValue.trim()])
        form.setFieldValue('todoInput', '')
    }

    const deleteAllTodos = () => {
        setTodos([])
    }
    return (
        <div className='flex gap-3 items-center'>
            <Form
                onFinish={addTodo}
                form={form}
            >
                <Flex gap={10}>
                    <FormItem
                        name='todoInput'
                        rules={[
                            { required: true, message: "Please write something" },
                            { min: 6, message: "Min 6 character" },
                            { max: 30, message: 'Max 30 character' }
                        ]}
                    >
                        <Input
                            onChange={(e) => {
                                setInputValue(e.target.value)
                            }}
                            placeholder="Add Todo..." style={{ height: 40, width: 400 }} />
                    </FormItem>
                    <FormItem>
                        <Button htmlType='submit' type='primary' style={{ height: 40 }}><FaPlus />Add Todo</Button>
                    </FormItem>
                </Flex>
            </Form>

            <Popconfirm
                title="Delete the tasks"
                description="Are you sure to delete this tasks?"
                onConfirm={deleteAllTodos}
                okText="Yes"
                cancelText="No"
            >
                <Button disabled={todos.length > 0 ? false : true} color='danger' variant='solid' style={{ height: 40, marginBottom: 22 }}><MdDelete className='text-xl' />Delete All Todos</Button>
            </Popconfirm>
        </div>
    )
}

export default TodoInputs
