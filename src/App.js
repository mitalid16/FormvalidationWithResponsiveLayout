
import './App.css';
import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
const schema = yup.object().shape({
  name: yup.string().required('Name is required'),
  email: yup.string().email('Invalid email').required('Email is required'),
  message: yup.string().min(10, 'Message must be at least 10 characters'),
});


const App = () => {
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema)
  });

  const onSubmit = (data) => {
    console.log(data);
    alert('Form submitted successfully!');
  };

  return (
    <div className="container">
      <form className="form" onSubmit={handleSubmit(onSubmit)}>
        <h2>Contact Us</h2>

        <label>Name</label>
        <input type="text" {...register('name')} />
        <p className="error">{errors.name?.message}</p>

        <label>Email</label>
        <input type="email" {...register('email')} />
        <p className="error">{errors.email?.message}</p>

        <label>Message</label>
        <textarea {...register('message')} />
        <p className="error">{errors.message?.message}</p>

        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default App;