import Card from "../components/Card";
import Input from "../components/Input";
import Button from "../components/Button";

export default function RegisterPage() {
  return (
    <div className="max-w-sm mx-auto mt-10">
      <Card className="border-green-600 shadow-lg" title="Create Account">
        <Input label="Full Name" className="border-green-400" />
        <Input label="Phone" />
        <Button color="green">Register</Button>
      </Card>
    </div>
  );
}
