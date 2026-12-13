import { Attachment } from './attachment.entity';

describe('Attachment Entity', () => {
  const create = (mimeType: string) =>
    Attachment.create({
      taskId: 'task-1',
      uploadedBy: 'user-1',
      fileName: 'dosya',
      fileUrl: '/uploads/dosya',
      fileSize: 1024,
      mimeType,
    });

  it('resim türünü tanır', () => {
    expect(create('image/png').isImage()).toBe(true);
    expect(create('application/pdf').isImage()).toBe(false);
  });

  it('belge türlerini tanır', () => {
    expect(create('application/pdf').isDocument()).toBe(true);
    expect(create('text/plain').isDocument()).toBe(false);
  });
});
