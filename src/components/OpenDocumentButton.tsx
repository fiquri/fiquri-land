'use client'

import Link from 'next/link'
import { Button } from '@payloadcms/ui'
import { useDocumentInfo } from '@payloadcms/ui'


export default function OpenDocumentButton() {
  const { data } = useDocumentInfo()

  if (!data?.collectionName || !data?.documentId) return null

  return (

    <Link href={`/admin/collections/${data.collectionName}/${data.documentId}`}>

      <Button>Open Document</Button>
    </Link>
  )
}