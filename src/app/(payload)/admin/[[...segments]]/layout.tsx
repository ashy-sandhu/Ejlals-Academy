import { handleServerFunctions, RootLayout } from '@payloadcms/next/layouts'
import configPromise from '@payload-config'
import { ServerFunctionClient } from 'payload'
import { importMap } from '../importMap'
import './custom.scss'
import '@payloadcms/ui/css'

type Args = {
    children: React.ReactNode
}

const serverFunction: ServerFunctionClient = async function (args) {
    'use server'
    return handleServerFunctions({
        ...args,
        config: configPromise,
        importMap,
    })
}

const Layout = ({ children }: Args) => {
    return (
        <RootLayout
            config={configPromise}
            importMap={importMap}
            serverFunction={serverFunction}
        >
            {children}
        </RootLayout>
    )
}

export default Layout
