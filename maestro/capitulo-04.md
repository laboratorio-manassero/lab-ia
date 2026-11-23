# Capítulo 4: Operador Multiplicador Espectral y Autoadjunticidad de la Función $\Xi$

## 4.1 Operador Multiplicador Espectral
Sea $\xi(s) = \frac{1}{2} s (s-1) \pi^{-s/2} \Gamma(s/2) \zeta(s)$ la función entera completada de Riemann. Sobre el espacio de Hilbert espectral $\mathcal{H}_{\text{esp}} = L^2(\mathbb{R}, d\gamma)$, definimos el operador multiplicador $\Xi: \mathcal{D}(\Xi) \subset \mathcal{H}_{\text{esp}} \to \mathcal{H}_{\text{esp}}$ mediante la regla de asignación:
$$(\Xi f)(\gamma) := \xi\left(\frac{1}{2} + i\gamma\right) f(\gamma),$$
con dominio denso maximal dado por $\mathcal{D}(\Xi) = \left\{ f \in L^2(\mathbb{R}, d\gamma) \;\middle|\; \gamma \mapsto \xi\left(\frac{1}{2} + i\gamma\right) f(\gamma) \in L^2(\mathbb{R}, d\gamma) \right\}$.

### Teorema 4.1 (Realidad de la Función Xi y Autoadjunticidad de $\Xi$)
El multiplicador espectral $\xi\left(\frac{1}{2} + i\gamma\right)$ es estrictamente real para todo $\gamma \in \mathbb{R}$. En consecuencia, el operador $\Xi$ es autoadjunto sobre su dominio $\mathcal{D}(\Xi) \subset L^2(\mathbb{R}, d\gamma)$.

#### Demostración
Sea $\gamma \in \mathbb{R}$ arbitrario y $s = \frac{1}{2} + i\gamma \in \mathbb{C}$. Por la ecuación funcional global de la función $\xi$, satisfecha sobre todo el plano complejo:
$$\xi(s) = \xi(1-s) \implies \xi\left(\frac{1}{2} + i\gamma\right) = \xi\left(1 - \left(\frac{1}{2} + i\gamma\right)\right) = \xi\left(\frac{1}{2} - i\gamma\right).$$
Asimismo, dado que $\xi(s)$ es holomorfa en $\mathbb{C}$ y toma valores reales sobre la recta real $\mathbb{R} \subset \mathbb{C}$, el principio de reflexión de Schwarz establece que $\overline{\xi(s)} = \xi(\overline{s})$. Aplicando dicho principio a la variable $s = \frac{1}{2} + i\gamma$:
$$\overline{\xi\left(\frac{1}{2} + i\gamma\right)} = \xi\left(\overline{\frac{1}{2} + i\gamma}\right) = \xi\left(\frac{1}{2} - i\gamma\right).$$
Igualando las expresiones obtenidas mediante la ecuación funcional y el principio de reflexión de Schwarz, deduciéndose:
$$\overline{\xi\left(\frac{1}{2} + i\gamma\right)} = \xi\left(\frac{1}{2} + i\gamma\right), \quad \forall \gamma \in \mathbb{R}.$$
La invarianza bajo conjugación compleja demuestra la realidad del multiplicador $\phi(\gamma) = \xi\left(\frac{1}{2} + i\gamma\right) \in \mathbb{R}$. Finalmente, dado que todo operador de multiplicación por una función medible real en $L^2(\mathbb{R}, d\gamma)$ es autoadjunto, se concluye que $\Xi = \Xi^*$. ◼