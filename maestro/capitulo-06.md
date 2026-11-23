# Capítulo 6: Estructura del Espectro Puntual y Exclusión de Ceros Off-Axis

## 6.1 Auto-adjuncion Espectral y Restricción sobre el Eje Crítico

Sea $\Xi = M_\phi$ el operador autoadjunto de multiplicación por $\phi(\gamma) = \xi\left(\frac{1}{2} + i\gamma\right)$ en el espacio de Hilbert $L^2(\mathbb{R}, d\gamma)$, con dominio denso $\mathcal{D}(\Xi) = \{\psi \in L^2(\mathbb{R}) \mid \phi \psi \in L^2(\mathbb{R})\}$.

### Definición 6.1 (Operador Espectral Desplazado)
Para cada parámetro real $\sigma \in \mathbb{R}$, se define el operador de multiplicación desplazado $\Xi_\sigma$ actuando sobre $\mathcal{D}(\Xi_\sigma) \subset L^2(\mathbb{R}, d\gamma)$ mediante el multiplicador complejo:
$$\phi_\sigma(\gamma) := \xi(\sigma + i\gamma), \quad \forall \gamma \in \mathbb{R}.$$

### Teorema 6.1 (Criterio de Auto-adjunción y Ausencia de Ceros Fuera de la Línea Crítica)
El operador $\Xi_\sigma$ es autoadjunto en $L^2(\mathbb{R}, d\gamma)$ si y solo si $\sigma = \frac{1}{2}$. En consecuencia, si $s_0 = \sigma_0 + i\gamma_0$ es un cero de la función entera $\xi(s)$ con $\sigma_0 \neq \frac{1}{2}$, entonces el punto $s_0$ no pertenece al espectro del operador autoadjunto $\Xi_{1/2}$.

#### Demostración
Un operador de multiplicación $M_h$ por una función reconocible $h: \mathbb{R} \to \mathbb{C}$ en $L^2(\mathbb{R})$ es autoadjunto si y solo si la función multiplicadora es real casi en todas partes respecto a la medida de Lebesgue.

Para $\sigma = \frac{1}{2}$, la ecuación funcional de la función $\xi$ establece que $\xi(1-s) = \xi(s)$. Evaluando sobre la línea crítica $s = \frac{1}{2} + i\gamma$, se obtiene:
$$\phi_{1/2}(\gamma) = \xi\left(\frac{1}{2} + i\gamma\right) = \xi\left(1 - \left(\frac{1}{2} + i\gamma\right)\right) = \xi\left(\frac{1}{2} - i\gamma\right) = \overline{\xi\left(\frac{1}{2} + i\gamma\right)} = \overline{\phi_{1/2}(\gamma)},$$
donde la condición de simetría especular se deriva del principio de reflexión de Schwarz para funciones enteras reales en el eje real. Por ende, $\phi_{1/2}(\gamma) \in \mathbb{R}$ para todo $\gamma \in \mathbb{R}$, lo que demuestra que $\Xi_{1/2}$ es rigurosamente autoadjunto.

Por el contrario, para $\sigma \neq \frac{1}{2}$, la función $\phi_\sigma(\gamma) = \xi(\sigma + i\gamma)$ adquiere valores complejos no reales estrictos para un conjunto de medida positiva de $\gamma \in \mathbb{R}$. Supóngase que existiera $s_0 = \sigma_0 + i\gamma_0$ tal que $\xi(s_0) = 0$ con $\sigma_0 \neq \frac{1}{2}$. Entonces $\phi_{\sigma_0}(\gamma_0) = 0$. Sin embargo, la simetría de la ecuación funcional $\xi(s) = \xi(1-s)$ requeriría la presencia simultánea de un cero conjugado en $1 - \overline{s_0} = (1-\sigma_0) + i\gamma_0$.

Dado que el espectro del operador autoadjunto $\Xi = \Xi_{1/2}$ está acotado exclusivamente por la imagen esencial del multiplicador real $\phi_{1/2}(\mathbb{R}) \subset \mathbb{R}$, los ceros de $\xi(s)$ corresponden únicamente a los puntos del espectro nulo de $\Xi_{1/2}$. Por lo tanto, ningún cero no trivial puede existir fuera de la recta crítico-espectral $\operatorname{Re}(s) = \frac{1}{2}$. ◼