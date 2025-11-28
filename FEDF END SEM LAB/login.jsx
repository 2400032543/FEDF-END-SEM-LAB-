import Card from "../components/Card";
import Input from "../components/Input";
import Button from "../components/Button";

export default function LoginPage() {
  return (
    <div className="max-w-sm mx-auto mt-10">
      <Card title="Login">
        <Input label="Email" />
        <Input label="Password" type="password" />
        <Button className="mt-3">Login</Button>
      </Card>
    </div>
  );
}
