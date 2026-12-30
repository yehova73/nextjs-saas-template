"use server";

import { prisma } from "@/lib/prisma";
import { emailService } from "@/lib/emails/email-service";
import { ServerActionResponse } from "@/hooks/use-server-action";

export const sendContactMessageAction = async (props: {
  firstName: string;
  subject: string;
  email: string;
  message: string;
}): Promise<ServerActionResponse<null>> => {
  await emailService.sendAdminContactRequestEmail({
    email: props.email,
    message: props.message,
    name: props.firstName,
    subject: props.subject,
    type: "contact",
  });
  await prisma.contactRequest.create({
    data: {
      email: props.email,
      firstName: props.firstName,
      lastName: "",
      message: props.message,
      subject: props.subject,
    },
  });
  return {
    status: "ok",
    message: {
      title: "Message sent",
      description: "We'll get back to you within 24 hours.",
    },
  };
};

export async function deleteContactRequest(id: string) {
  await prisma.contactRequest.delete({
    where: { id },
  });
}
