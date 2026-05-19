import Link from "next/link";
import { ArrowRight, Play, ShoppingBag, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      <header className="flex items-center justify-between px-6 py-4">
        <h1 className="font-heading text-2xl font-bold text-secondary-500">
          FUSHION
        </h1>
        <div className="flex items-center gap-3">
          <Link href="/login">
            <Button variant="ghost" size="sm">
              Sign in
            </Button>
          </Link>
          <Link href="/register">
            <Button size="sm">Get Started</Button>
          </Link>
        </div>
      </header>

      <main>
        <section className="px-6 py-16 text-center">
          <div className="mx-auto max-w-2xl">
            <h2 className="font-heading text-4xl font-bold leading-tight text-secondary-500 md:text-6xl">
              Watch.{" "}
              <span className="text-primary-500">Shop.</span>{" "}
              Deliver.
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Where culture moves and fashion follows. Discover trending styles
              through creator videos, shop the looks, and get them delivered to
              your door.
            </p>
            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <Link href="/register">
                <Button size="lg" className="gap-2">
                  Start Shopping
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/feed">
                <Button variant="outline" size="lg" className="gap-2">
                  <Play className="h-4 w-4" />
                  Watch Videos
                </Button>
              </Link>
            </div>
          </div>
        </section>

        <section className="border-t border-gray-100 bg-gray-50 px-6 py-16">
          <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-3">
            <div className="text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-50">
                <Play className="h-7 w-7 text-primary-500" />
              </div>
              <h3 className="mt-4 font-heading text-lg font-bold">
                Watch & Discover
              </h3>
              <p className="mt-2 text-sm text-gray-600">
                Scroll through trending videos from top creators showcasing the
                hottest styles.
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-50">
                <ShoppingBag className="h-7 w-7 text-primary-500" />
              </div>
              <h3 className="mt-4 font-heading text-lg font-bold">
                Shop the Look
              </h3>
              <p className="mt-2 text-sm text-gray-600">
                See something you love? Tap to shop the exact items worn in
                videos. Easy checkout.
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-50">
                <Truck className="h-7 w-7 text-primary-500" />
              </div>
              <h3 className="mt-4 font-heading text-lg font-bold">
                Fast Delivery
              </h3>
              <p className="mt-2 text-sm text-gray-600">
                Get your orders delivered quickly. Track in real-time from
                purchase to delivery.
              </p>
            </div>
          </div>
        </section>

        <section className="px-6 py-16 text-center">
          <h3 className="font-heading text-2xl font-bold text-secondary-500">
            Join the Movement
          </h3>
          <p className="mt-2 text-gray-600">
            Whether you&apos;re a buyer, vendor, or creator &mdash; there&apos;s a place for
            you on FUSHION.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3 max-w-3xl mx-auto">
            <div className="card p-6">
              <h4 className="font-heading text-lg font-bold text-primary-500">
                Buyers
              </h4>
              <p className="mt-2 text-sm text-gray-600">
                Discover and shop unique fashion from the freshest videos.
              </p>
            </div>
            <div className="card p-6">
              <h4 className="font-heading text-lg font-bold text-primary-500">
                Vendors
              </h4>
              <p className="mt-2 text-sm text-gray-600">
                List your products and reach a new generation of shoppers.
              </p>
            </div>
            <div className="card p-6">
              <h4 className="font-heading text-lg font-bold text-primary-500">
                Creators
              </h4>
              <p className="mt-2 text-sm text-gray-600">
                Create content, tag products, and earn commission on every sale.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-gray-100 px-6 py-8 text-center text-sm text-gray-500">
        <p>&copy; {new Date().getFullYear()} FUSHION. Culture moves. Fashion follows.</p>
      </footer>
    </div>
  );
}
