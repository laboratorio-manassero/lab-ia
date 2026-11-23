# Capítulo 4: Operador Multiplicador de Riemann y Hermiticidad en la Línea Crítica

## 4.1 Operador Multiplicador $\Xi$ sobre el Espacio Espectral
Sea $\xi(s) = \frac{1}{2} s (s-1) \pi^{-s/2} \Gamma\left(\frac{s}{2}\right) \zeta(s)$ la función entera completada de Riemann. Sobre el espacio de Hilbert espectral $\mathcal{H}_{\text{esp}} = L^2(\mathbb{R}, d\gamma)$, definimos el operador multiplicador $\Xi: \mathcal{D}(\Xi) \subset \mathcal{H}_{\text{esp}} \to \mathcal{H}_{\text{esp}}$ mediante la acción analítica en la línea crítica:
$$(\Xi f)(\gamma) := \xi\left(\frac{1}{2} + i\gamma\right) f(\gamma),$$
con dominio maximal denso definido por $\mathcal{D}(\Xi) = \left\{ f \in L^2(\mathbb{R}, d\gamma) \;\middle|\; \gamma \mapsto \xi\left(\frac{1}{2} + i\gamma\right) f(\gamma) \in L^2(\mathbb{R}, d\gamma) \right\}$.

### Lema 4.1 (Realidad de $\xi$ sobre la Línea Crítica y Autoadjunticidad de $\Xi$)
El operador multiplicador $\Xi$ es simétrico y autoadjunto en $\mathcal{D}(\Xi)$, lo que garantiza que el valor $\xi\left(\frac{1}{2} + i\gamma\right)$ es estrictamente real para todo $\gamma \in \mathbb{R}$.

#### Demostración
Consideremos la ecuación funcional de la función $\xi$ de Riemann, dada por $\xi(s) = \xi(1-s)$ para todo $s \in \mathbb{C}$. Evaluando en el punto de la línea crítica $s = \frac{1}{2} + i\gamma$ con $\gamma \in \mathbb{R}$, se obtiene la identidad simétrica:
$$\xi\left(\frac{1}{2} + i\gamma\right) = \xi\left(1 - \left(\frac{1}{2} + i\gamma\right)\right) = \xi\left(\frac{1}{2} - i\gamma\right).$$
Por otra parte, dado que la función zeta de Riemann $\zeta(s)$ y la función gamma $\Gamma(s)$ satisfacen condiciones de realismo sobre el eje real $\mathbb{R}$, la función entera completada $\xi(s)$ toma valores reales para $s \in \mathbb{R}$. En consecuencia, por el principio de reflexión de Schwarz, para todo $s \in \mathbb{C}$ se cumple $\overline{\xi(s)} = \xi(\bar{s})$. Sustituyendo $s = \frac{1}{2} + i\gamma$:
$$\overline{\xi\left(\frac{1}{2} + i\gamma\right)} = \xi\left(\overline{\frac{1}{2} + i\gamma}\right) = \xi\left(\frac{1}{2} - i\gamma\right).$$
Combinando la ecuación funcional con el principio de reflexión de Schwarz, deducimos:
$$\overline{\xi\left(\frac{1}{2} + i\gamma\right)} = \xi\left(\frac{1}{2} + i\gamma\right), \quad \forall \gamma \in \mathbb{R}.$$
Esta equidad demuestra la realidad exacta de $\xi\left(\frac{1}{2} + i\gamma\right)$. Para cualquier par de funciones $f, g \in \mathcal{D}(\Xi)$, evaluando el producto escalar en $\mathcal{H}_{\text{esp}}$:
$$\langle \Xi f, g \rangle_{\mathcal{H}_{\text{esp}}} = \int_{-\infty}^\infty \xi\left(\frac{1}{2} + i\gamma\right) f(\gamma) \overline{g(\gamma)} \, d\gamma = \int_{-\infty}^\infty f(\gamma) \overline{\xi\left(\frac{1}{2} + i\gamma\right) g(\gamma)} \, d\gamma = \langle f, \Xi g \rangle_{\mathcal{H}_{\text{esp}}}.$$
Puesto que $\Xi$ coincide con su adjunto $\Xi^*$ en el dominio maximal $\mathcal{D}(\Xi)$, se concluye que $\Xi$ es autoadjunto en $\mathcal{H}_{\text{esp}}$. ◼