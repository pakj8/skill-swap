// pages/_app.js
import { ApolloProvider } from "@apollo/client";
import { apolloClient } from "../lib/apollo";
import "../styles/globals.css";

export default function App({ Component, pageProps }) {
  return (
    <ApolloProvider client={apolloClient}>
      <Component {...pageProps} />
    </ApolloProvider>
  );
}
