# Capítulo 4: Operador Multiplicador Espectral y Simetría de la Función $\xi(s)$

## 4.1 Operador Multiplicador Espectral
Sea $\xi(s) = \frac{1}{2} s (s-1) \pi^{-s/2} \Gamma(s/2) \zeta(s)$ la función entera completada de Riemann. Sobre el espacio de Hilbert $\mathcal{H} = L^2(\mathbb{R}, d\gamma)$, definimos el operador de multiplicación espectral $K: \mathcal{D}(K) \subset \mathcal{H} \to \mathcal{H}$ mediante
$$(K f)(\gamma) = \Phi(\gamma) f(\gamma), \quad \text{donde } \Phi(\gamma) = \xi\left(\frac{1}{2} + i\gamma\right),$$
con dominio denso $\mathcal{D}(K) = \{ f \in L^2(\mathbb{R}, d\gamma) \mid \Phi \cdot f \in L^2(\mathbb{R}, d\gamma) \}$.

### Teorema 4.1 (Realidad de la Función Multiplicadora en la Línea Crítica)
La función espectral $\Phi(\gamma) = \xi\left(\frac{1}{2} + i\gamma\right)$ toma valores estrictamente reales para todo $\gamma \in \mathbb{R}$. Consecuentemente, el operador multiplicador $K$ es autoadjunto sobre su dominio maximal $\mathcal{D}(K)$.

#### Demostración
Puesto que la función entera completada de Riemann $\xi(s)$ satisface la ecuación funcional $\xi(s) = \xi(1-s)$ sobre el plano complejo $\mathbb{C}$, evaluamos dicha relación directamente sobre la línea crítica $s = \frac{1}{2} + i\gamma$ con $\gamma \in \mathbb{R}$:
$$\xi\left(\frac{1}{2} + i\gamma\right) = \xi\left(1 - \left(\frac{1}{2} + i\gamma\right)\right) = \xi\left(\frac{1}{2} - i\gamma\right).$$
Por otra parte, los coeficientes del desarrollo en serie de Taylor de la función entera $\xi(s)$ alrededor del punto real $s = 1/2$ son estrictamente reales. En consecuencia, $\xi(s)$ satisface el principio de reflexión de Schwarz $\overline{\xi(s)} = \xi(\bar{s})$ para todo $s \in \mathbb{C}$. Aplicando este principio al punto $s = \frac{1}{2} + i\gamma$, obtenemos:
$$\overline{\Phi(\gamma)} = \overline{\xi\left(\frac{1}{2} + i\gamma\right)} = \xi\left(\overline{\frac{1}{2} + i\gamma}\right) = \xi\left(\frac{1}{2} - i\gamma\right).$$
Igualando las dos expresiones obtenidas para el término $\xi\left(\frac{1}{2} - i\gamma\right)$, deducimos de manera inequívoca la identidad:
$$\overline{\Phi(\gamma)} = \Phi(\gamma), \quad \forall \gamma \in \mathbb{R}.$$
Esto demuestra que la función multiplicadora $\Phi: \mathbb{R} \to \mathbb{R}$ es puramente real y medible. Dado que todo operador de multiplicación definido por una función a valores reales medibles sobre $L^2(\mathbb{R}, d\gamma)$ es maximalmente simétrico y autoadjunto, se concluye que $K = K^*$ en el dominio $\mathcal{D}(K)$. ◼