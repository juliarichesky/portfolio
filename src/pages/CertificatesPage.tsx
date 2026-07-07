import { banners } from '@/constants'
import { certificates } from '@/data'
import { Post, PostBody } from '@/components/ui'

export function CertificatesPage() {
  return (
    <Post
      id="certificados"
      title="certificados"
      banner={banners.certificados}
      breadcrumb={[{ label: 'início', href: '/' }, { label: 'certificados' }]}
      tags={['certificates', 'courses', 'learning']}
    >
      <PostBody>
        <p>cursos e certificações que já concluí ao longo da jornada.</p>

        <ul className="space-y-3">
          {certificates.map((certificate) => (
            <li key={certificate.id}>
              <article className="rounded-md border border-border bg-surface/50 p-4">
                <h3 className="font-semibold text-fg">{certificate.title}</h3>
                <p className="mt-1 text-sm text-muted">
                  {certificate.issuer} · {certificate.date}
                </p>
                <p className="mt-3 text-xs">
                  <a
                    href={certificate.href}
                    target="_blank"
                    rel="noreferrer"
                    className="text-link-alt hover:underline"
                  >
                    ver certificado →
                  </a>
                </p>
              </article>
            </li>
          ))}
        </ul>
      </PostBody>
    </Post>
  )
}
