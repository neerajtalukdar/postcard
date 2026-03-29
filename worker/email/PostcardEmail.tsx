import {
  Html, Head, Body, Container, Img, Text, Section, Row, Column, Button, Hr
} from '@react-email/components'
import * as React from 'react'

interface PostcardEmailProps {
  senderName: string
  recipientName: string
  message: string
  photoUrl: string
  shareUrl: string
  stampEmoji: string
  senderLocation: string
  sentDate: string
}

export function PostcardEmail({
  senderName, recipientName, message, photoUrl, shareUrl,
  stampEmoji, senderLocation, sentDate
}: PostcardEmailProps) {
  return (
    <Html>
      <Head />
      <Body style={{ backgroundColor: '#fef9f0', fontFamily: 'Georgia, serif' }}>
        <Container style={{ maxWidth: '560px', margin: '0 auto', padding: '24px' }}>
          <Text style={{ color: '#92400e', fontSize: '12px', letterSpacing: '2px', textTransform: 'uppercase', textAlign: 'center' }}>
            You&apos;ve received a postcard
          </Text>

          {/* Photo */}
          <Section style={{ borderRadius: '8px', overflow: 'hidden', marginBottom: '0' }}>
            <Img src={photoUrl} alt="Postcard photo" width="100%" style={{ display: 'block', borderRadius: '8px 8px 0 0' }} />
          </Section>

          {/* Back of postcard */}
          <Section style={{ backgroundColor: '#faf7f0', border: '1px solid #e5dcc8', borderTop: 'none', borderRadius: '0 0 8px 8px', padding: '20px' }}>
            <Row>
              <Column style={{ width: '55%', paddingRight: '16px', borderRight: '1px dashed #d4c9a8' }}>
                <Text style={{ color: '#a07840', fontSize: '10px', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '8px' }}>Message</Text>
                <Text style={{ color: '#4a3728', fontSize: '14px', lineHeight: '1.6', fontStyle: 'italic' }}>{message}</Text>
              </Column>
              <Column style={{ width: '45%', paddingLeft: '16px' }}>
                <Text style={{ textAlign: 'right', fontSize: '24px', margin: '0 0 8px' }}>{stampEmoji}</Text>
                <Hr style={{ borderColor: '#d4c9a8', margin: '8px 0' }} />
                <Text style={{ color: '#4a3728', fontSize: '12px', lineHeight: '1.5' }}>
                  {recipientName}
                </Text>
                <Text style={{ color: '#92400e', fontSize: '10px', marginTop: '12px' }}>
                  From {senderName}, {senderLocation}
                </Text>
                <Text style={{ color: '#b0a080', fontSize: '10px' }}>{sentDate}</Text>
              </Column>
            </Row>
          </Section>

          <Section style={{ textAlign: 'center', marginTop: '24px' }}>
            <Button
              href={shareUrl}
              style={{ backgroundColor: '#78350f', color: '#fff', padding: '12px 32px', borderRadius: '99px', fontSize: '14px', textDecoration: 'none' }}
            >
              Open your postcard ✉️
            </Button>
          </Section>
        </Container>
      </Body>
    </Html>
  )
}
