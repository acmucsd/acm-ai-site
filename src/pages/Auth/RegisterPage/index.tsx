import React, { useState } from 'react';
import './index.less';
import DefaultLayout from '../../../components/layouts/default';
import { Form, Input, message, Button, Checkbox, Layout } from 'antd';
import { useForm, Controller } from 'react-hook-form';
import { registerUser, loginUser } from '../../../actions/auth';
import { useHistory, useLocation, Link } from 'react-router-dom';
import { safeRedirect } from '../../../utils/redirect';

const { Content } = Layout;

function RegisterPage() {

  const history = useHistory();
  const location = useLocation();
  const { handleSubmit, watch, control, formState: { errors } } = useForm();
  const [ UCSDChecked, setUCSDChecked] = useState(true);
  // comp sites link here with ?redirect= so people land back on the comp site after signing up
  const redirect = safeRedirect(new URLSearchParams(location.search).get('redirect'));

  const onSubmit = (values: any) => {
    if (errors.confirmPassword) {
      handlePasswordErrors(errors);
    }
    registerUser({ ...values, isUCSD: UCSDChecked }).then((res) => {
      if (redirect) {
        // logs in as the new account so people land back on the comp site already logged in.
        // window.location instead of history.push since the comp site can be on its own subdomain
        return loginUser({ username: values.username, password: values.password }).then(() => {
          window.location.href = redirect;
        });
      }
      message.success('Registered! Redirecting to login page');
      history.push('/login');
    }).catch(() => {});
  };

  return (
    <DefaultLayout>
      <div className="RegisterPage">
        <Content className="registerDetails">
          <div className="registerHeader">
            <h2>Register</h2>
            <p>
            An ACM AI account will help you get the most out of our events and
            opportunities whether it be for awesome competitions or cool
            networking events!
            </p>
          </div>

          <Form onSubmitCapture={handleSubmit(onSubmit)}>
            <Controller
              render={({ field }) => (
                <Form.Item hasFeedback className="compact">
                  <Input
                    {...field}
                    size="large"
                    type="text"
                    placeholder="Username"
                    name="username"
                    autoComplete="off"
                  />
                </Form.Item>
              )}
              control={control}
              rules={{ required: true }}
              name="username"
            />
            <Controller
              render={({ field }) => (
                <Form.Item className="compact">
                  <Input
                    {...field}
                    size="large"
                    type="text"
                    placeholder="Email"
                    name="email"
                    autoComplete="off"
                  />
                </Form.Item>
              )}
              name="email"
              control={control}
              rules={{
                required: true,
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i,
                  message: 'invalid email address',
                },
              }}
            />
            <Controller
              render={({ field }) => ( 
                <Form.Item className="compact">
                  <Input.Password
                    {...field}
                    size="large"
                    type="password"
                    placeholder="Password"
                    name="password"
                  />
                </Form.Item>
              )}
              name="password"
              control={control}
              rules={{ required: true, minLength: 6 }}
            />
            <Controller
              render={({ field }) => ( 
                <Form.Item className="compact">
                  <Input.Password
                    {...field}
                    size="large"
                    type="password"
                    placeholder="Confirm Password"
                    name="confirmPassword"
                  />
                </Form.Item>
              )}
              name="confirmPassword"
              control={control}
              rules={{
                required: true,
                validate: (value) => watch('password') === value,
              }}
            />

            <Form.Item>
              <Checkbox checked={UCSDChecked} onChange={(e) => setUCSDChecked(e.target.checked)}>
                <p>From UCSD</p>
              </Checkbox>
            </Form.Item>  

            <div className="errorBox">
              {errors.username && <p className="danger">Missing username</p>}
              {errors.email &&
                ((errors.email.type === 'required' && (
                  <p className="danger">Missing email</p>
                )) ||
                  (errors.email.type === 'pattern' && (
                    <p className="danger">Email is invalid</p>
                  )))}
              {errors.password &&
                ((errors.password.type === 'minLength' && (
                  <p className="danger">Password is not long enough</p>
                )) ||
                  (errors.password.type === 'required' && (
                    <p className="danger">Password is required</p>
                  )))}
              {errors.confirmPassword?.type === 'required' && (
                <p className="danger">Need to confirm password</p>
              )}
              {errors.confirmPassword?.type === 'validate' && (
                <p className="danger">Passwords need to match</p>
              )}
            </div>

            <Button htmlType="submit" size="large" id="registerButton">
              <p>Register</p>
            </Button>
          </Form>

          <div className="loginLink">
            <Link to='./login'>
            <p>Already have an account? Log in</p>
            </Link>
          </div>

        </Content>
      </div>
    </DefaultLayout>
  );
}
function handlePasswordErrors(errors: any) {
  if (errors.confirmPassword) {
    switch (errors.confirmPassword.type) {
      case 'required': {
        message.error('Please confirm your password');
        break;
      }
      case 'validate': {
        message.error("Passwords don't match");
        break;
      }
    }
  }
}
export default RegisterPage;
