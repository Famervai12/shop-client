import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

function App() {
  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <Card className="w-full max-w-lg border-4 bg-yellow-light p-0 shadow-lg">
        <CardHeader className="gap-3 border-b-3 border-border bg-primary p-6">
          <p className="text-sm font-extrabold uppercase tracking-[0.2em]">
            Shop Client
          </p>
          <CardTitle className="text-4xl">Big ideas. Bold style.</CardTitle>
          <CardDescription className="text-base text-foreground">
            A neubrutalist storefront, ready to make some noise.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-6">
          <p>
            Strong borders, bright colors, and zero unnecessary polish. Your
            next favorite thing starts here.
          </p>
        </CardContent>
        <CardFooter className="px-6 pb-6">
          <Button type="button">Explore the shop</Button>
        </CardFooter>
      </Card>
    </main>
  )
}

export default App
