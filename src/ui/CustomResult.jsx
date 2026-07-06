import { Button, Result } from 'antd'
import React from 'react'

const CustomResult = () => {
    return (
        <Result
            title="You do not have any todos!"
            extra={
                <Button type="primary" key="console">
                    Start Creat
                </Button>
            }
        />
    )
}

export default CustomResult
