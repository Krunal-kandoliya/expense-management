import React, { useState, useEffect } from "react";
import Layout from "../components/Layout";
import { Form, Input, message, Modal, Select, Table,DatePicker } from "antd";
import axios from "axios";
import {UnorderedListOutlined,AreaChartOutlined,EditOutlined,DeleteOutlined} from '@ant-design/icons'
import Spinner from "../components/Spinner";
import moment from 'moment'
import Analytic from "../components/Analytic";

const Home = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [all, setAll] = useState([]);
  const[freq,setFreq]=useState('7')
  const[selectdate,setSelectdate]=useState([])
  const[type,setType]=useState('all')
  const[viewdata,setViewdata]=useState('table')
  const[editable,setEditable]=useState(null)
  const {RangePicker}=DatePicker

  const columns = [
    {
      title: "Date",
      dataIndex: "date",
      render:(text)=><span>{moment(text).format('YYYY-MM-DD')}</span>
    },
    {
      title: "Amount",
      dataIndex: "amount",
    },
    {
      title: "Type",
      dataIndex: "type",
    },
    {
      title: "Category",
      dataIndex: "category",
    },
    {
      title: "Refrence",
      dataIndex: "refrence",
    },
    {
      title: "Actions",
      render:(text,record)=>(
        <div>
          <EditOutlined onClick={()=>{
            setEditable(record)
            setIsModalOpen(true)
          }}/>
          <DeleteOutlined className="mx-2" onClick={()=>handledelete(record)}/>
        </div>
      )
    },
  ];

  const handledelete=async(record)=>{
    try {
      setLoading(true)
      await axios.post('http://localhost:8080/api/v1/transations/delete-transation',{
        transationId:record._id
      })
      setLoading(false)
    } catch (error) {
      setLoading(false)
      console.log(error)
      message.success('Deleted Succesfull')
    }
  }


  const getalltransations = async () => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));
      setLoading(true);
      const {data} = await axios.post(
        "http://localhost:8080/api/v1/transations/get-transation",
        { userid: user._id,freq,selectdate,type }
      );
      setLoading(false);
    
   if(data?.success){
    setAll(data.transation)
   }
    
    } catch (error) {
      console.log(error);
      setLoading(false);
      message.error("All transation Fetched Succesfull");
    }
  };

    useEffect(() => {
    getalltransations();
  }, [freq,selectdate,type]);

  const handlesubmit = async (values) => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));
      setLoading(true);
      if(editable){
        await axios.post("http://localhost:8080/api/v1/transations/edit-transation",
      {
        payload:{
          ...values,
          // userId:user._id,

        },
        transationId:editable._id
      }
    )
    console.log(editable)
    window.location.reload()
    setLoading(false)
      }else{
        await axios.post(
          "http://localhost:8080/api/v1/transations/add-transation",
          { ...values, userid: user._id }
        );
        setLoading(false);
        window.location.reload()
        message.success("transation add Succesfull");
        setEditable(null)
        setIsModalOpen(false);
      }
      
    } catch (error) {
      setLoading(false);
      message.error("failed to add transation");
    }
  };

  return (
    <Layout>
    
      {loading && <Spinner />}
      <div className="filters">
        <div>
          <h6>select Frequency</h6>
          <Select value={freq} onChange={(values)=>setFreq(values)}>

          <Select.Option value='7'>Last 1 Week</Select.Option>
          <Select.Option value='30'>Last 1 Month</Select.Option>
          <Select.Option value='365'>Last 1 Year</Select.Option>
          <Select.Option value='custom'>Custom</Select.Option>
          </Select>
          {freq === 'custom' && <RangePicker value={selectdate} onChange={(values)=>setSelectdate(values)} />}
        </div>
        <div>
          <h6>select Frequency</h6>
          <Select value={type} onChange={(values)=>setType(values)}>

          <Select.Option value='all'> All </Select.Option>
          <Select.Option value='income'>Income</Select.Option>
          <Select.Option value='expense'>Expense</Select.Option>
          
          </Select>
          {freq === 'custom' && <RangePicker value={selectdate} onChange={(values)=>setSelectdate(values)} />}
        </div>
         <div className="switch-icon">
          <UnorderedListOutlined className={`mx-2 ${viewdata === 'table' ? 'active-icon': 'inactive-icon'}`} onClick={()=>setViewdata('table')}/>
          <AreaChartOutlined className={`mx-2 ${viewdata === 'analytics' ? 'active-icon': 'inactive-icon'}`}  onClick={()=>setViewdata('analytics')}/>
          </div>
        <div>
         
          <button
            className="btn btn-primary"
            onClick={() => setIsModalOpen(true)}
          >
            Add New{" "}
          </button>
        </div>
      </div>
      <div className="contact">
        {
          viewdata === 'table' ? <Table columns={columns} dataSource={all} /> :
          <Analytic all={all}/>
        }
        
      </div>

      <Modal
        title={editable ? 'Edit Transation' : 'Add Transation'}
    
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        footer={false}
      >
        <hr />
        <Form layout="vertical" onFinish={handlesubmit} initialValues={editable}>
          <Form.Item label="Amount" name="amount">
            <Input type="text" />
          </Form.Item>

          <Form.Item label="type" name="type">
            <Select>
              <Select.Option value="income">Income</Select.Option>
              <Select.Option value="expense">Expense</Select.Option>
            </Select>
          </Form.Item>

          <Form.Item label="Category" name="category">
            <Select>
              <Select.Option value="salary">Salary</Select.Option>
              <Select.Option value="tip">Tip</Select.Option>
              <Select.Option value="project">Project</Select.Option>
              <Select.Option value="food">Food</Select.Option>
              <Select.Option value="movie">Movie</Select.Option>
              <Select.Option value="bills">Bills</Select.Option>
              <Select.Option value="medical">Medical</Select.Option>
              <Select.Option value="fee">Fees</Select.Option>
              <Select.Option value="tax">Tax</Select.Option>
            </Select>
          </Form.Item>

          <Form.Item label="Date" name="date">
            <Input type="date" />
          </Form.Item>

          <Form.Item label="Refrence" name="refrence">
            <Input type="text" />
          </Form.Item>

          <Form.Item label="Description" name="description">
            <Input type="text" />
          </Form.Item>

          <div className="d-flex justify-content-end ">
            <button type="submit" className="btn btn-primary">
             {editable ? "Update" : 'Save'}
            </button>
          </div>
        </Form>
      </Modal>
    </Layout>
  
  );
};

export default Home;
