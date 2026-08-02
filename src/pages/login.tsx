import { getUserFormConfig } from '../form/configs/user-form-configs';
import { DynamicForm } from '../form/dynamic-form';

const loginFormConfig = getUserFormConfig('user-a');

export const Login = () => {
  if (!loginFormConfig) {
    return null;
  }

  const onSubmit = (values: Record<string, string | File | null>) => {
    console.log(values);
  };

  return (
    <div style={{ width: '600px', margin: '0 auto' }}>
      <div style={{ marginBottom: '40px' }}>
        <h1>Login Page</h1>
      </div>
      <DynamicForm config={loginFormConfig} onSubmit={onSubmit} />
    </div>
  );
};
