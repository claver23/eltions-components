import type { Meta, StoryObj } from '@storybook/react';
import { Button } from './Button';
import { ArrowRight, Mail, Trash2, CheckCircle, Ghost } from 'lucide-react';

const meta: Meta<typeof Button> = {
  title: 'Etlions/Atoms/Button',
  component: Button,
  tags: ['autodocs'], 
  argTypes: {
    variant: { 
      control: 'select', 
      options: ['primary', 'secondary', 'outline', 'danger', 'success', 'ghost'] 
    },
    size: { 
      control: 'select', 
      options: ['sm', 'md', 'lg'] 
    },
    isLoading: { control: 'boolean' },
    isFullWidth: { control: 'boolean' },
    disabled: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof Button>;

// Historia principal con iconos
export const WithIcons: Story = {
  args: {
    children: 'Enviar Mensaje',
    variant: 'primary',
    leftIcon: <Mail size={18} />,
    rightIcon: <ArrowRight size={18} />,
  },
};

// Galería de todas las variantes semánticas
export const AllVariants: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-4">
      <Button {...args} variant="primary">Primary</Button>
      <Button {...args} variant="secondary">Secondary</Button>
      <Button {...args} variant="outline">Outline</Button>
      <Button {...args} variant="danger" leftIcon={<Trash2 size={18} />}>Danger</Button>
      <Button {...args} variant="success" leftIcon={<CheckCircle size={18} />}>Success</Button>
      <Button {...args} variant="ghost" leftIcon={<Ghost size={18} />}>Ghost</Button>
    </div>
  ),
};

// Demostración del estado de carga
export const LoadingState: Story = {
  args: {
    children: 'Guardar Cambios',
    isLoading: true,
    variant: 'primary',
  },
};

// Demostración de ancho completo (ideal para móviles)
export const FullWidth: Story = {
  render: (args) => (
    <div className="w-full max-w-md p-4 border rounded-xl border-slate-200">
      <p className="mb-4 text-sm text-slate-500">Ejemplo en contenedor de formulario:</p>
      <Button {...args} isFullWidth variant="primary">
        Iniciar Sesión
      </Button>
    </div>
  ),
};

// Comparativa de tamaños
export const AllSizes: Story = {
  render: () => (
    <div className="flex items-end gap-4">
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
    </div>
  ),
};

export const IconOnlyPill: Story = {
  args: {
    variant: 'primary',
    isPill: true,
    isIconOnly: true,
    children: null,
    leftIcon: <ArrowRight size={20} />,
  },
};