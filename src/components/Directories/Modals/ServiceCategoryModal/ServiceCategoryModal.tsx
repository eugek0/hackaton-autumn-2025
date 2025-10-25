import type { ModalProps } from "@/containers/Directories/types"
import { Form, Input, Modal } from "antd"
import { useForm } from "antd/es/form/Form"
import { useEffect, type FC } from "react"
import type { ServicesCategoryForm } from "./types"

const ServiceCategoryModal: FC<ModalProps> = ({open, onClose}) => {
    const [form] = useForm<ServicesCategoryForm>()

    useEffect(() => {
        
    }, [])

    return (
        <Modal open={open} title="Справочник услуг крупно" onCancel={onClose}>
            <Form form={form}>
                <Form.Item<ServicesCategoryForm> name='name'>
                    <Input />
                </Form.Item>
            </Form>
        </Modal>
    )
}

export default ServiceCategoryModal;