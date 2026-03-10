import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import ExacteraLogo from "@/assets/Exactera_logo.svg";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-primary text-primary-foreground px-6 py-4 flex items-center gap-4">
        <img src={ExacteraLogo} alt="Exactera" className="h-8 brightness-0 invert" />
        <span className="text-sm font-medium opacity-80">Prototype</span>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-6 py-12 space-y-10">
        <div className="space-y-2">
          <h1
            className="text-foreground"
            style={{
              fontSize: "var(--font-h1)",
              fontWeight: "var(--font-h1-weight)",
              lineHeight: "var(--font-h1-line)",
            }}
          >
            Welcome to your Exactera prototype
          </h1>
          <p className="text-muted-foreground text-lg">
            This template includes the Exactera design system with branded components, colors, and typography.
          </p>
        </div>

        {/* Buttons */}
        <Card>
          <CardHeader>
            <CardTitle>Buttons</CardTitle>
            <CardDescription>Primary, outlined, and text variants with semantic colors</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-wrap gap-3">
              <Button variant="primary">Primary</Button>
              <Button variant="primary-positive">Positive</Button>
              <Button variant="primary-destructive">Destructive</Button>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button variant="outlined">Outlined</Button>
              <Button variant="outlined-positive">Outlined Positive</Button>
              <Button variant="outlined-destructive">Outlined Destructive</Button>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button variant="text">Text</Button>
              <Button variant="text-positive">Text Positive</Button>
              <Button variant="text-destructive">Text Destructive</Button>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button variant="link">Link</Button>
              <Button variant="link-positive">Link Positive</Button>
              <Button variant="link-destructive">Link Destructive</Button>
            </div>
          </CardContent>
        </Card>

        {/* Badges */}
        <Card>
          <CardHeader>
            <CardTitle>Badges</CardTitle>
            <CardDescription>Semantic badge variants</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-3">
              <Badge>Default</Badge>
              <Badge variant="secondary">Secondary</Badge>
              <Badge variant="success">Success</Badge>
              <Badge variant="warning">Warning</Badge>
              <Badge variant="neutral">Neutral</Badge>
              <Badge variant="destructive">Destructive</Badge>
              <Badge variant="outline">Outline</Badge>
            </div>
          </CardContent>
        </Card>

        {/* Input */}
        <Card>
          <CardHeader>
            <CardTitle>Input</CardTitle>
            <CardDescription>Input states with validation</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 max-w-md">
            <Input label="Default" placeholder="Enter text..." helperText="This is helper text" />
            <Input label="Error state" placeholder="Invalid value" inputState="error" validationMessage="This field is required" />
            <Input label="Success state" placeholder="Valid value" inputState="success" validationMessage="Looks good!" />
          </CardContent>
        </Card>

        {/* Color Palette */}
        <Card>
          <CardHeader>
            <CardTitle>Color Palette</CardTitle>
            <CardDescription>Exactera design tokens</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="space-y-2">
                <div className="h-16 rounded-lg bg-primary" />
                <p className="text-sm font-medium">Primary (Navy)</p>
              </div>
              <div className="space-y-2">
                <div className="h-16 rounded-lg bg-secondary" />
                <p className="text-sm font-medium">Secondary (Teal)</p>
              </div>
              <div className="space-y-2">
                <div className="h-16 rounded-lg bg-success" />
                <p className="text-sm font-medium">Success</p>
              </div>
              <div className="space-y-2">
                <div className="h-16 rounded-lg bg-error" />
                <p className="text-sm font-medium">Error</p>
              </div>
              <div className="space-y-2">
                <div className="h-16 rounded-lg bg-warning" />
                <p className="text-sm font-medium">Warning</p>
              </div>
              <div className="space-y-2">
                <div className="h-16 rounded-lg bg-info" />
                <p className="text-sm font-medium">Info</p>
              </div>
              <div className="space-y-2">
                <div className="h-16 rounded-lg bg-neutral-500" />
                <p className="text-sm font-medium">Neutral</p>
              </div>
              <div className="space-y-2">
                <div className="h-16 rounded-lg bg-auxiliary-purple" />
                <p className="text-sm font-medium">Auxiliary Purple</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default Index;
