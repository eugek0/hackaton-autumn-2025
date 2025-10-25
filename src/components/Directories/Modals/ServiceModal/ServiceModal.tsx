import type { ModalProps } from "@/containers/Directories/types"
import { Form, Modal } from "antd"
import { useForm } from "antd/es/form/Form"
import { useEffect, type FC } from "react"
import type { ServiceFormI } from "./types"


const ServiceModal: FC<ModalProps> = ({open, onClose}) => {
    const [form] = useForm<ServiceFormI>()

    useEffect(() => {
        
    }, [])

    return (
        <Modal title="Услуги" open={open} onCancel={onClose}>
            <Form form={form}>
                <Form.Item<ServiceFormI> name="name">
                    
                </Form.Item>
            </Form>
        </Modal>
    )
}

export default ServiceModal